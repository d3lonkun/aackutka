"""Membuat file suara (mp3) untuk papan komunikasi KUTKA.
8 suara (4 perempuan + 4 laki-laki). Tiap suara berbicara Indonesia DAN Inggris dengan suara yang sama.

  python buat_suara.py contoh     -> hanya contoh pendek tiap suara (didengar dulu, folder "contoh")
  python buat_suara.py            -> membuat semua suara ke folder audio (boleh diulang, yang sudah ada dilewati)
  python buat_suara.py f1 m1      -> hanya suara tertentu (f1-f4 perempuan, m1-m4 laki-laki)

Sebelumnya:  pip install -U edge-tts
"""
import asyncio, json, os, sys
try:
    import edge_tts
except ImportError:
    sys.exit('Jalankan dulu:  pip install -U edge-tts')

BASE = os.path.dirname(os.path.abspath(__file__))
AUDIO = os.path.join(BASE, 'audio')
# kode: (nama suara, suara Microsoft yang dipakai). Nama harus sama dengan daftar di index.html
PERSONAS = {
    'f1': ('Sari', ['en-US-AvaMultilingualNeural']),
    'f2': ('Mia',  ['en-US-EmmaMultilingualNeural']),
    'f3': ('Luna', ['fr-FR-VivienneMultilingualNeural']),
    'f4': ('Anna', ['de-DE-SeraphinaMultilingualNeural']),
    'm1': ('John', ['en-US-AndrewMultilingualNeural']),
    'm2': ('Budi', ['en-US-BrianMultilingualNeural']),
    'm3': ('Rio',  ['fr-FR-RemyMultilingualNeural']),
    'm4': ('Adam', ['de-DE-FlorianMultilingualNeural']),
}
RATE = '-5%'   # sedikit pelan, tanpa mengubah nada supaya suara tetap alami

def prep(t):
    # kata tunggal diberi titik supaya intonasinya selesai dengan wajar (tidak seperti robot)
    return t if t[-1] in '.!?,' else t + '.'

async def make(sem, text, voice, path):
    if os.path.exists(path) and os.path.getsize(path) > 500:
        return True
    err = None
    async with sem:
        for n in range(4):
            try:
                await edge_tts.Communicate(prep(text), voice, rate=RATE).save(path)
                return True
            except Exception as e:
                err = e
                await asyncio.sleep(1.5 * (n + 1))
    print('GAGAL:', text, '-', err)
    return False

async def main():
    args = sys.argv[1:]
    ids = [a for a in args if a in PERSONAS] or list(PERSONAS)
    avail = {v['ShortName'] for v in await edge_tts.list_voices()}
    use = {}
    for pid in ids:
        name, cands = PERSONAS[pid]
        v = next((c for c in cands if c in avail), None)
        if v:
            use[pid] = (name, v)
            print(f'{pid} {name}: {v}')
        else:
            print(f'{pid} {name}: suara tidak tersedia, dilewati')
    sem, jobs = asyncio.Semaphore(4), []
    if 'contoh' in args:
        os.makedirs(os.path.join(BASE, 'contoh'), exist_ok=True)
        for pid, (name, v) in use.items():
            for tag, text in {'id': f'Halo, namaku {name}. Aku mau makan dan minum.',
                              'en': f'Hello, my name is {name}. I want to eat and drink.',
                              'mau': 'mau'}.items():
                jobs.append(make(sem, text, v, os.path.join(BASE, 'contoh', f'{pid}_{name}_{tag}.mp3')))
    else:
        M = json.load(open(os.path.join(AUDIO, 'manifest.json'), encoding='utf-8'))
        for pid, (name, v) in use.items():
            for lg in ('id', 'en'):
                folder = os.path.join(AUDIO, f'{lg}-{pid}')
                os.makedirs(folder, exist_ok=True)
                for text, i in M[lg].items():
                    jobs.append(make(sem, text, v, os.path.join(folder, f'{i}.mp3')))
    ok = await asyncio.gather(*jobs)
    print(f'Selesai: {sum(ok)} berhasil, {len(ok) - sum(ok)} gagal. Kalau ada yang gagal, jalankan lagi.')

asyncio.run(main())
