"""Membuat file suara (mp3) untuk papan komunikasi KUTKA.
Cara pakai: pip install -U edge-tts   lalu   python buat_suara.py
Hasilnya masuk ke folder audio/ (id-f, id-m, en-f, en-m). Boleh dijalankan ulang kapan saja."""
import asyncio, json, os, sys
try:
    import edge_tts
except ImportError:
    sys.exit('Jalankan dulu:  pip install -U edge-tts')

AUDIO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio')
M = json.load(open(os.path.join(AUDIO, 'manifest.json'), encoding='utf-8'))
# (bahasa, jenis): (suara yang dicoba berurutan, kecepatan, nada). Dibuat sedikit pelan dan ceria untuk anak.
PLAN = {
    ('id', 'f'): (['id-ID-GadisNeural'], '-8%', '+6Hz'),
    ('id', 'm'): (['id-ID-ArdiNeural'], '-8%', '+0Hz'),
    ('en', 'f'): (['en-US-AnaNeural', 'en-US-JennyNeural', 'en-US-AriaNeural'], '-5%', '+0Hz'),
    ('en', 'm'): (['en-US-GuyNeural', 'en-US-AndrewNeural', 'en-US-ChristopherNeural'], '-8%', '+0Hz'),
}

async def make(sem, text, voice, rate, pitch, path):
    if os.path.exists(path) and os.path.getsize(path) > 500:
        return True
    err = None
    async with sem:
        for n in range(4):
            try:
                await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(path)
                return True
            except Exception as e:
                err = e
                await asyncio.sleep(1.5 * (n + 1))
    print('GAGAL:', text, '-', err)
    return False

async def main():
    names = {v['ShortName'] for v in await edge_tts.list_voices()}
    sem, jobs = asyncio.Semaphore(4), []
    for (lg, g), (cands, rate, pitch) in PLAN.items():
        voice = next((v for v in cands if v in names), cands[0])
        print(f'{lg}-{g}: memakai suara {voice}')
        folder = os.path.join(AUDIO, f'{lg}-{g}')
        os.makedirs(folder, exist_ok=True)
        for text, i in M[lg].items():
            jobs.append(make(sem, text, voice, rate, pitch, os.path.join(folder, f'{i}.mp3')))
    ok = await asyncio.gather(*jobs)
    print(f'Selesai: {sum(ok)} berhasil, {len(ok) - sum(ok)} gagal. Kalau ada yang gagal, jalankan lagi.')

asyncio.run(main())
