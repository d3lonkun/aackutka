// Piktogram SVG buatan sendiri. Kunci = teks Inggris kata di papan.
// Perintah: C x y r warna | R x y w h warna [rx] | P path warna | L path warna [tebal]
// A x y rotasi warna [skala] (panah) | K x y skala baju pose (anak) | F x y skala baju (wajah)
// V (hati) | Q (tanda tanya) | H (tangan) | U (jempol). Warna: b o y r g k s w t c p x l
(()=>{
const P={b:'#2f80d8',o:'#f58a1f',y:'#ffc82c',r:'#e5392f',g:'#3cb56d',k:'#26324a',s:'#f3c79b',w:'#fff',t:'#8b5a2b',c:'#a8d8f7',p:'#ff93aa',x:'#cfd6e3',l:'#b79cff'};
const f=c=>P[c]||'none';
const G=(x,y,s,r,i)=>`<g transform="translate(${x} ${y}) rotate(${r||0}) scale(${s||1})">${i}</g>`;
const ARM={n:'M-10,-8L-17,8M10,-8L17,8',p:'M-10,-8L-17,8M10,-8L32,-8',h:'M-10,-8L-14,2L0,-3M10,-8L17,8',w:'M-10,-8L-17,8M10,-8L20,-26',b:'M-10,-8L8,4M10,-8L-8,4'};
const S={
C:(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f(c)}"/>`,
R:(x,y,w,h,c,q=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f(c)}"/>`,
P:(d,c)=>`<path d="${d}" fill="${f(c)}"/>`,
L:(d,c,w=5)=>`<path d="${d}" fill="none" stroke="${f(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
A:(x,y,r,c,s=1)=>G(x,y,s,r,`<path d="M-24,-7H4V-18L26,0L4,18V7H-24z" fill="${f(c)}"/>`),
V:(x,y,s)=>G(x,y,s,0,`<path d="M0,14L-20,-6Q-26,-20 -14,-24Q-4,-26 0,-16Q4,-26 14,-24Q26,-20 20,-6z" fill="${P.r}"/>`),
Q:(x,y,s)=>G(x,y,s,0,`<circle r="26" fill="${P.l}"/><path d="M-9,-8Q-9,-18 0,-18Q10,-18 10,-9Q10,-3 0,2V6" fill="none" stroke="${P.k}" stroke-width="6" stroke-linecap="round"/><circle cy="15" r="3.5" fill="${P.k}"/>`),
H:(x,y,s,c)=>G(x,y,s,0,`<g fill="${f(c)}"><rect x="-20" y="-4" width="40" height="34" rx="12"/><rect x="-19" y="-30" width="9" height="34" rx="4"/><rect x="-9" y="-36" width="9" height="40" rx="4"/><rect x="1" y="-36" width="9" height="40" rx="4"/><rect x="11" y="-30" width="9" height="34" rx="4"/><path d="M-20,12L-32,-4L-24,-8L-14,6z"/></g>`),
U:(x,y,r,s)=>G(x,y,s,r,`<rect x="-30" y="-2" width="16" height="36" rx="3" fill="${P.b}"/><path d="M-10,0L2,-28Q14,-30 12,-14L10,-4H32Q40,-2 38,8L32,26Q30,32 22,32H-10z" fill="${P.s}"/>`),
K:(x,y,s,sh,po='n')=>G(x,y,s,0,`<path d="${ARM[po]}" stroke="${P.s}" stroke-width="6" stroke-linecap="round" fill="none"/><rect x="-8" y="10" width="7" height="22" rx="3" fill="${P.k}"/><rect x="1" y="10" width="7" height="22" rx="3" fill="${P.k}"/><rect x="-12" y="-14" width="24" height="28" rx="8" fill="${f(sh)}"/><circle cy="-25" r="11" fill="${P.s}"/><path d="M-11,-27Q-10,-39 0,-37Q11,-39 11,-27Q4,-32 -11,-27z" fill="${P.k}"/><circle cx="-4" cy="-24" r="1.5" fill="${P.k}" stroke="none"/><circle cx="4" cy="-24" r="1.5" fill="${P.k}" stroke="none"/>`),
F:(x,y,s,sh)=>G(x,y,s,0,`<path d="M-30,38Q-30,14 0,14Q30,14 30,38z" fill="${f(sh)}"/><circle cy="-8" r="24" fill="${P.s}"/><path d="M-24,-10Q-26,-34 0,-33Q26,-34 24,-10Q14,-22 0,-20Q-14,-22 -24,-10z" fill="${P.k}"/><circle cx="-8" cy="-5" r="2.6" fill="${P.k}" stroke="none"/><circle cx="8" cy="-5" r="2.6" fill="${P.k}" stroke="none"/><path d="M-8,5Q0,12 8,5" stroke="${P.k}" fill="none" stroke-width="2.5" stroke-linecap="round"/>`)
};
const I={
'GO BACK':'P M26,50L50,28L74,50z r/R 32 50 36 24 y/R 45 60 10 14 t/A 52 86 180 b .55',
'LANGUAGE':'C 50 50 33 c/L M17,50H83M50,17Q28,50 50,83M50,17Q72,50 50,83 b 3',
'yes':'C 50 50 36 g/L M32,52L44,64L68,38 w 9',
'want':'P M12,74Q28,64 48,68L68,62Q78,62 76,70Q74,76 66,76L46,82Q28,86 12,82z s/V 58 40 .9/C 78 24 6 o',
'QUICK CHAT':'R 10 18 54 38 b 14/P M24,54L18,72L42,54z b/R 40 40 50 36 y 14/P M74,74L82,90L60,74z y',
'I':'K 50 54 1.3 b h','what':'Q 50 50 1.4',
'no':'C 50 50 36 r/L M36,36L64,64M64,36L36,64 w 9',
'finish':'R 28 18 6 72 k 3/R 34 20 42 34 w 0/R 34 20 14 11 k 0/R 62 20 14 11 k 0/R 48 31 14 11 k 0/R 34 42 14 11 k 0/R 62 42 14 11 k 0',
'a':'C 50 50 32 r/C 40 38 7 p','you':'K 50 54 1.3 y p','who':'F 40 56 .85 b/Q 76 26 .75',
'please':'P M50,16Q38,38 38,58L50,84L62,58Q62,38 50,16z s/L M50,30V68 k 2',
'stop':'H 50 52 1.1 r','to':'A 36 50 0 k .9/C 80 50 9 r','he':'K 50 54 1.3 g n',
'where':'P M8,32L36,22L64,32L92,22V72L64,84L36,74L8,84z g/L M36,22V74M64,32V84 w 2/P M50,8Q72,8 72,30Q72,48 50,70Q28,48 28,30Q28,8 50,8z r/C 50 30 8 w',
'hello':'H 44 54 1 s/L M80,28Q90,42 80,56 b 4/L M70,34Q76,42 70,50 b 3',
'not':'C 50 50 33 b/L M26,74L74,26 r 8','with':'K 38 54 1.2 b p/C 76 62 11 o',
'we':'K 24 58 .85 g n/K 76 58 .85 y n/K 50 54 1.05 b n',
'when':'R 12 20 58 58 w 6/R 12 20 58 14 r 6/L M26,14V26M56,14V26 k 4/C 70 70 20 w/L M70,56V70L80,76 k 4',
'good':'U 50 50 0 1.1','again':'L M74,32A28,28,0,1,0,78,58 b 9/P M58,14L88,26L66,48z b',
'and':'C 24 50 14 b/L M46,50H62M54,42V58 k 5/C 80 50 14 y','they':'K 24 60 .8 o n/K 50 60 .8 b n/K 76 60 .8 r n',
'why':'K 36 58 1.15 o n/Q 74 28 .75','bad':'U 50 50 180 1.1',
'all':'C 50 50 38 x/C 36 36 9 o/C 64 36 9 o/C 36 64 9 o/C 64 64 9 o',
'PARTICLES':'L M14,68Q50,6 86,68 k 4/C 14 70 7 b/C 50 36 7 y/C 86 70 7 o',
'CLEAR':'P M20,66L52,28L80,50L48,88z p/P M20,66L34,48L64,72L48,88z b/L M10,94Q28,84 50,94 b 3',
'how':'L M26,26L60,80 x 9/C 24 24 13 b/L M74,26L40,80 o 9',
'poop':'P M24,82Q12,82 14,70Q16,60 30,58Q26,46 40,42Q40,28 54,20Q56,34 68,36Q86,40 80,56Q92,60 88,72Q88,82 76,82z t/C 40 60 5 w/C 62 60 5 w/C 41 61 2.4 k/C 61 61 2.4 k/L M44,72Q51,78 58,72 k 2.5',
'pee':'R 30 14 40 26 w 5/P M20,42H80Q80,70 50,76Q20,70 20,42z w/R 38 76 24 12 w 3/C 50 28 4 c',
'KEYBOARD':'R 10 26 80 48 k 8/L M24,40H28M40,40H44M56,40H60M72,40H76M24,52H28M40,52H44M56,52H60M72,52H76 w 7/L M30,64H70 w 7',
'go':'K 38 54 1.2 b n/A 78 52 0 g .6','help':'C 50 50 36 r/R 43 24 14 52 w 3/R 24 43 52 14 w 3',
'tell':'K 34 60 1.15 o n/R 52 14 40 28 w 12/P M58,40L54,54L70,40z w/L M60,24H84M60,32H76 b 3',
'eat':'C 50 50 34 b/C 50 50 22 c/L M10,22V78M90,22V78 x 5',
'live':'P M12,50L50,16L88,50z o/R 22 50 56 38 y 2/R 42 62 16 26 t 2/R 28 56 10 10 c 1/R 62 56 10 10 c 1',
'big':'C 40 56 30 r/C 82 24 9 w','up':'A 50 50 -90 b 1.3','come':'A 24 56 0 o .55/K 64 54 1.2 g n',
'put':'R 18 58 64 28 o 4/R 38 24 24 24 b 4/L M50,6V16 k 4',
'hear':'P M30,46Q30,16 54,16Q78,16 78,42Q78,58 64,66Q58,72 60,82Q58,92 46,90Q40,88 44,80Q52,78 50,68Q46,62 40,58Q30,54 30,46z s/L M44,42Q44,30 58,32 b 3/L M86,32Q94,48 86,64 b 4',
'drink':'P M28,16H72L66,86H34z c/P M31,40H69L66,86H34z b',
'be':'C 22 50 13 b/L M44,43H60M44,57H60 k 5/R 68 36 26 26 b 3','small':'C 66 50 28 w/C 26 66 9 r','down':'A 50 50 90 r 1.3',
'get':'P M10,76Q28,64 48,70L68,66Q78,66 78,72Q78,78 66,80L48,84Q28,88 10,84z s/C 44 38 15 y/L M44,31V45 o 4',
'like':'U 42 54 0 1/V 78 26 .8','know':'K 36 58 1.15 b n/C 72 30 14 y/R 66 44 12 8 x 2',
'sit':'R 70 22 8 62 t 3/K 48 50 1 b n/R 34 60 46 8 t 3/R 36 66 6 22 t 2/R 72 66 6 22 t 2',
'end':'L M12,50H72 k 7/R 74 24 14 52 r 3',
'fast':'P M22,62Q22,38 42,38L56,56Q76,58 84,66V76H22z r/L M6,48H20M4,62H14 x 4/R 22 70 62 8 w 3',
'in':'L M22,34V78H78V34 k 7/C 50 54 12 b',
'give':'R 26 44 48 40 r 4/R 22 34 56 14 r 3/R 46 34 8 50 y 0/P M50,34Q34,10 28,24Q30,34 50,34Q70,34 72,24Q66,10 50,34z y',
'love':'K 36 58 1.15 g h/V 72 40 1.2','think':'K 36 60 1.15 o n/C 62 46 4 w/C 70 36 6 w/C 78 22 17 w/L M70,22H86 k 3',
'ride':'C 26 74 14 w/C 76 74 14 w/L M26,74L46,74L58,52M46,74L38,50H62 k 4/K 54 40 .75 g n',
'people':'K 32 54 1.1 b n/K 68 54 1.1 p n/K 50 72 .6 y n',
'slow':'P M16,68Q16,38 46,38Q76,38 76,68z g/C 84 60 10 y/R 24 66 9 12 y 3/R 60 66 9 12 y 3/L M28,54Q46,42 64,54 w 2/C 87 58 2 k',
'out':'L M22,48V78H78V48 k 7/C 62 28 12 b','make':'R 14 54 30 30 o 3/R 56 54 30 30 b 3/R 35 22 30 30 y 3',
'look':'P M6,50Q50,10 94,50Q50,90 6,50z w/C 50 50 18 t/C 50 50 9 k/C 56 44 4 w','feel':'K 50 54 1.3 b h/V 50 44 .45',
'sleep':'R 12 52 76 22 b 4/R 12 34 22 22 y 6/R 12 74 6 12 k 1/R 82 74 6 12 k 1/L M58,14H76L58,32H76 k 4',
'body':'K 50 54 1.35 o n','more':'C 28 34 11 b/C 60 34 11 b/C 28 66 11 b/L M60,66H88M74,52V80 k 6',
'on':'R 12 30 76 40 g 20/C 68 50 15 w','do':'C 50 62 24 g/R 24 70 52 14 b 5/L M62,10L50,46 s 10',
'find':'C 42 42 26 c/L M62,62L86,86 k 10/L M30,32Q34,26 42,26 w 3',
'play':'C 50 50 36 w/P M50,14A36,36,0,0,1,86,50H50z r/P M50,86A36,36,0,0,1,14,50H50z b/P M14,50A36,36,0,0,1,50,14V50z y',
'wear':'P M22,28L40,16Q50,30 60,16L78,28L92,46L76,54L72,48V86H28V48L24,54L8,46z b',
'color':'C 50 30 19 r/C 32 62 19 y/C 68 62 19 b','some':'C 30 36 12 b/C 64 36 12 b/C 47 68 12 b',
'off':'R 12 30 76 40 x 20/C 32 50 15 w','have':'K 40 54 1.25 b b/C 74 62 10 o',
'read':'P M8,28Q28,18 50,30V84Q28,74 8,82z w/P M92,28Q72,18 50,30V84Q72,74 92,82z w/L M18,42Q30,38 42,44M18,56Q30,52 42,58M58,44Q70,38 82,42M58,58Q70,52 82,56 b 3',
'work':'K 38 54 1.2 b p/L M76,38V84 x 8/C 76 34 11 x','turn':'L M30,88V52Q30,34 48,34H62 y 12/P M58,14L86,34L58,54z y',
'time':'C 50 50 38 r/C 50 50 30 w/L M50,26V50L66,60 k 5','that':'P M10,46H46Q50,42 54,44L56,58Q50,62 40,62H10z s/C 78 52 10 b',
'there':'P M10,64L34,44L58,64z r/R 16 64 36 24 y 2/R 28 72 12 16 t 2/P M72,8Q90,8 90,26Q90,40 72,58Q54,40 54,26Q54,8 72,8z r/C 72 26 6 w'
};
const cache={};
// Gambar 3D (img/*.png) dipakai dulu; kata yang belum punya gambar 3D memakai SVG di atas.
const IM={"GO BACK": "i05", "LANGUAGE": "i04", "yes": "i13", "I": "i10", "what": "i02", "no": "i82", "finish": "i08", "a": "i18", "you": "i11", "who": "i30", "please": "i14", "stop": "i12", "to": "i56b", "he": "i79", "where": "i20", "hello": "i21", "not": "i16", "with": "i23", "we": "i34", "when": "i28", "good": "i03", "again": "i77", "and": "i33", "they": "i31", "why": "i25", "bad": "i07", "all": "i64", "PARTICLES": "k_particles", "CLEAR": "i38", "how": "i42", "poop": "i40", "pee": "i66c", "KEYBOARD": "i46", "go": "i41", "tell": "i75a", "eat": "i69", "drink": "i43", "like": "i68", "know": "i53", "give": "i50", "love": "i09", "think": "i48", "ride": "i49", "people": "i17", "out": "k_out", "look": "i72", "feel": "i19", "sleep": "i55", "more": "i52", "on": "i51", "do": "i58", "find": "i59", "play": "i63", "wear": "i61", "color": "i57", "off": "i70", "read": "i66b", "work": "i74a", "turn": "i32", "time": "i78", "that": "i71a", "big": "k_besar", "small": "k_kecil", "up": "k_up", "down": "k_down", "fast": "k_fast", "slow": "k_slow", "come": "k_come", "put": "k_put", "hear": "k_hear", "be": "k_be", "get": "k_get", "sit": "k_sit", "make": "k_make", "body": "k_body", "have": "k_have", "some": "k_some", "there": "k_there", "want": "k_want", "help": "k_help", "live": "k_live", "in": "k_in", "QUICK CHAT": "k_quick_chat", "My name is": "k_qc_my_name_is", "I am 6 years old": "k_qc_my_age_is", "I live in": "k_qc_i_live_in", "Mom's phone number is": "k_qc_mom_s_phone_number_is", "Dad's phone number is": "k_qc_dad_s_phone_number_is", "I want to go home": "k_qc_go_home", "See you later!": "k_qc_see_you_later", "What's your name?": "k_qc_what_s_your_name", "How are you?": "k_qc_how_are_you", "Pick me up": "k_qc_pick_me_up", "Be careful": "k_qc_be_careful", "Thank you": "k_particle_thank_you", "You are welcome": "k_qc_you_are_welcome", "Welcome": "k_welcome", "Good morning!": "k_qc_good_morning", "Good afternoon!": "k_qc_good_afternoon", "Good evening!": "k_qc_selamat_sore", "Good night!": "k_qc_good_night", "I'm ok!": "k_qc_i_m_ok", "Excuse me": "k_qc_excuse_me", "Wait a moment": "k_qc_wait_a_moment", "Assalamualaikum": "k_qc_assalamualaikum", "Happy Eid": "k_qc_happy_holidays", "Enjoy your meal": "k_qc_enjoy_your_meal", "Me too": "k_qc_me_too", "I like": "k_qc_i_like", "Congratulations": "k_qc_congratulation", "I need help": "k_qc_help", "Sorry": "k_qc_sorry", "Waalaikumsalam": "k_qc_waalaikumsalam", "Let's play!": "k_qc_let_s_play", "I love you": "k_qc_i_love_you", "Finished": "k_qc_finished", "I am tired": "k_qc_i_am_tired", "I am sleepy": "k_qc_sleepy", "I need the toilet": "k_qc_i_need_the_toilet", "I don't like": "k_qc_i_don_t_like", "Never mind": "k_qc_never_mind", "May I?": "k_qc_may_i", "Don't touch": "k_qc_don_t_touch", "I don't want": "k_qc_i_don_t_want", "I don't know": "k_qc_i_don_t_know", "Bye-bye": "k_bye_bye", "watch out": "k_qc_watch_out", "but": "k_particle_but", "or": "k_particle_or", "because": "k_particle_because", "so": "k_particle_so", "if": "k_particle_if", "without": "k_without", "for": "k_particle_for", "from": "k_particle_from", "about": "k_particle_about", "include": "k_include", "ayo": "k_particle_ayo", "yuk": "k_particle_yuk", "deh": "k_particle_deh", "aja": "k_particle_aja", "sih": "k_particle_sih", "kok": "k_particle_kok", "kan": "k_particle_kan", "lah": "k_particle_lah", "nih": "k_particle_nih", "tuh": "k_particle_tuh", "gitu": "k_particle_gitu", "the": "k_particle_the", "which": "k_particle_which", "an": "k_particle_an", "of": "k_particle_of", "don't": "k_particle_don_t"};
window.icon=k=>{
 if(IM[k])return`<img src="img/${IM[k]}.png" alt="" draggable="false">`;
 const d=I[k];if(!d)return'';
 return cache[k]||(cache[k]=`<svg viewBox="0 0 100 100" stroke="#1f3350" stroke-width="2" stroke-linejoin="round" aria-hidden="true">${d.split('/').map(z=>{const a=z.trim().split(' ');return S[a[0]](...a.slice(1).map(v=>isNaN(v)?v:+v))}).join('')}</svg>`);
};
})();
