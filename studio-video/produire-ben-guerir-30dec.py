#!/usr/bin/env python3
# Production 30/12/2026 matin : Ben Guerir FR (flash actu festival Rehamna, lieu annoncé le 29/12) + Campagne Finale 2030 AR chiffre choc (78 297 < 80 000, Radio Mars 29/12)
# Musiques originales nouvelles : « Plaine de Rehamna » 96 BPM et « سعة الحلم » 126 BPM
# Voix IA Piper local 0 € : fr_FR-siwis-medium, ar_JO-kareem-medium
# AUDIO CORRIGÉ (bug 23/12) : pré-mixage voix+musique en WAV stéréo 44,1 kHz par numpy,
# aucun amix/apad ffmpeg. Mux vidéo + WAV en AAC. QC ffprobe/RMS obligatoire après production.
import os, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance

BASE = os.path.expanduser('~/workspace/manus-maroc-collections')
W, H = 1080, 1920
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
ARF = '/usr/share/fonts/truetype/noto/NotoKufiArabic-Black.ttf'
def font(s, ar=False): return ImageFont.truetype(ARF if ar else BOLD, s)

def center(d, y, text, f, fill=(255,255,255), stroke=6, ar=False):
    for line in text.split('\n'):
        ff = f
        while d.textlength(line, font=ff) > 780 and ff.size > 24:
            ff = font(ff.size-4, ar)
        w = d.textlength(line, font=ff)
        kw = dict(direction='rtl', language='ar') if ar else {}
        d.text(((W-w)/2, y), line, font=ff, fill=fill, stroke_width=stroke, stroke_fill=(0,0,0), **kw)
        y += ff.size*1.28
    return y

def slide(idx, path, title, sub, credit, ar=False, tag='VIP MAROCAIN'):
    src = Image.open(f'{BASE}/{path}').convert('RGB')
    tw, th = src.size; target = W/H
    if tw/th > target:
        nw = int(th*target)
        focus = [0.5, 0.35, 0.65, 0.5, 0.4, 0.6][idx % 6]
        x = int((tw-nw)*focus); src = src.crop((x, 0, x+nw, th))
    else:
        nh = int(tw/target); src = src.crop((0, (th-nh)//2, tw, (th-nh)//2+nh))
    im = src.resize((W, H)); im = ImageEnhance.Color(im).enhance(1.08)
    ov = Image.new('L', (1, H), 0)
    for y in range(H):
        a = 0
        if y < 480: a = int(150*(1-y/480))
        if y > H-840: a = max(a, int(230*((y-(H-840))/840)))
        ov.putpixel((0, y), a)
    im = Image.composite(Image.new('RGB', (W, H), (0,0,0)), im, ov.resize((W, H)))
    d = ImageDraw.Draw(im)
    d.rectangle([26, 26, W-26, H-26], outline=(212,175,55), width=6)
    d.rounded_rectangle([300, 58, 780, 132], radius=36, fill=(193,18,31))
    center(d, 72, tag, font(46), stroke=0)
    y = center(d, 1330, title, font(84, ar), (255,215,90), 8, ar)
    center(d, y+10, sub, font(52, ar), stroke=6, ar=ar)
    _lat=any('a'<=c.lower()<='z' for c in credit)
    center(d, H-210, credit, font(27, ar and not _lat), (235,235,235), 4, ar and not _lat)
    p = f'/tmp/slide-merzouga-{idx}-{abs(hash((title,sub,path)))%99999}.jpg'
    im.save(p, quality=92)
    return p

def music_stereo(dur, bpm, root, festive, seed):
    sr = 44100; n = int(sr*dur); t = np.arange(n)/sr; beat = 60/bpm
    scale = [1, 9/8, 5/4, 4/3, 3/2, 5/3, 15/8, 2]
    mix = np.zeros(n); rng = np.random.default_rng(seed)
    if festive:
        noise = rng.standard_normal(n); k = 300
        crowd = np.convolve(noise, np.ones(k)/k, mode='same')*8
        mix += crowd*0.035*(0.4+0.6*(0.5+0.5*np.sin(2*np.pi*t/dur*3-1))**2)
    else:
        # souffle d'eau doux : bruit filtré lent, très bas
        noise = rng.standard_normal(n); k = 2200
        water = np.convolve(noise, np.ones(k)/k, mode='same')*22
        mix += water*0.05*(0.6+0.4*np.sin(2*np.pi*t/7.0))
    def add(start, freq, length, amp, kind='pluck'):
        i0 = int(start*sr); i1 = min(n, i0+int(length*sr))
        if i0 >= n: return
        tt = np.arange(i1-i0)/sr
        if kind == 'pluck':
            env = np.exp(-tt*5); sig = np.sin(2*np.pi*freq*tt)+0.4*np.sin(4*np.pi*freq*tt)+0.15*np.sin(6*np.pi*freq*tt)
        elif kind == 'string':
            env = np.minimum(1, tt*5)*np.exp(-tt*1.1); sig = np.sin(2*np.pi*freq*tt)+0.3*np.sin(4*np.pi*freq*tt+0.4)
        elif kind == 'bass':
            env = np.exp(-tt*4); sig = np.sin(2*np.pi*freq*tt)+0.3*np.sin(4*np.pi*freq*tt)
        elif kind == 'drum':
            env = np.exp(-tt*18); sig = np.sin(2*np.pi*freq*np.exp(-tt*8)*tt)
        else:
            env = np.exp(-tt*26); sig = rng.standard_normal(len(tt))*0.6
        mix[i0:i1] += amp*env*sig
    bars = int(dur/beat/4)+1
    prog = [0, 5, 3, 4] if festive else [0, 5, 4, 3]
    for bar in range(bars):
        bt = bar*4*beat; deg = prog[bar % 4]; base = root*scale[deg]
        inten = min(1, 0.6+bar/max(1, bars)*0.5)
        if festive:
            for s in [0, 1, 2, 3]: add(bt+s*beat, base/2, beat*0.8, 0.3*inten, 'bass')
            for s, f, a in [(0,75,0.95),(0.5,280,0.35),(1,320,0.3),(1.5,75,0.8),(2,280,0.35),(2.5,75,0.9),(3,340,0.4),(3.5,280,0.35)]:
                add(bt+s*beat, f, 0.24, a*0.45*inten, 'drum')
            for s in [1, 3]: add(bt+s*beat, 0, 0.14, 0.12*inten, 'clap')
            seq = [4, 7, 9, 7, 5, 9, 7, 4]
            for i, s in enumerate(np.arange(0, 4, 0.5)):
                dgr = seq[(i+bar) % len(seq)]
                add(bt+s*beat, base*4*(scale[dgr % 7]*(2 if dgr >= 7 else 1)), beat*0.5, 0.09*inten, 'pluck')
        else:
            for s in [0, 2]: add(bt+s*beat, base/2, beat*1.7, 0.2*inten, 'bass')
            for s, f, a in [(0,85,0.45),(2,210,0.2)]:
                add(bt+s*beat, f, 0.3, a*0.38*inten, 'drum')
            seq = [7, 4, 2, 5, 4, 7]
            for i, s in enumerate([0, 0.66, 1.33, 2, 2.66, 3.33]):
                dgr = seq[(i+bar) % len(seq)]
                add(bt+s*beat, base*4*(scale[dgr % 7]*(2 if dgr >= 7 else 1)), beat*0.95, 0.09*inten, 'pluck')
        for iv in [0, 2, 4]:
            add(bt, base*2*scale[(deg+iv) % 7]*(2 if deg+iv >= 7 else 1), 4*beat, 0.038*inten, 'string')
    for iv in [0, 2, 4, 7]:
        add(dur-3.5, root*2*scale[iv % 7]*(2 if iv >= 7 else 1), 3.5, 0.08, 'string')
    mix *= 0.85/max(1e-6, np.max(np.abs(mix)))
    delay = int(sr*0.011)
    return np.stack([mix, np.roll(mix, delay)*0.92], axis=1)

def write_wav(path, stereo, sr=44100):
    with wave.open(path, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(stereo, -1, 1)*32767).astype(np.int16).tobytes())

def premix(voice_mp3, tempo, music_name, bpm, root, festive, seed):
    """Retourne (wav_mix, wav_musique, duree_totale). Mix numpy, aucun amix ffmpeg."""
    sr = 44100
    tmp = f'/tmp/voice-{os.path.basename(voice_mp3)}.wav'
    subprocess.run(['ffmpeg','-y','-v','error','-i',voice_mp3,'-af',f'atempo={tempo}','-ar',str(sr),'-ac','1',tmp], check=True)
    with wave.open(tmp) as w:
        frames = w.readframes(w.getnframes())
    voice = np.frombuffer(frames, dtype=np.int16).astype(np.float64)/32768.0
    voice *= 0.9/max(1e-6, np.max(np.abs(voice)))
    intro, outro = 1.2, 2.2
    total = intro + len(voice)/sr + outro
    n = int(total*sr)
    music = music_stereo(total, bpm, root, festive, seed)
    music_path = f'{BASE}/studio-video/musique/{music_name}'
    write_wav(music_path, music)
    # enveloppe musique : intro audible, ducking sous voix, remontée outro + fade final
    gain = np.full(n, 0.20)
    i_intro = int(intro*sr); i_voice_end = i_intro + len(voice)
    gain[:i_intro] = 0.85
    gain[i_voice_end:] = 0.50
    # transitions douces 0,3 s
    for a, b in [(i_intro, 0.20), (i_voice_end, 0.50)]:
        lo, hi = max(0, a-int(0.15*sr)), min(n, a+int(0.15*sr))
        gain[lo:hi] = np.linspace(gain[lo], b, hi-lo)
    fade = int(1.8*sr)
    gain[-fade:] *= np.linspace(1, 0, fade)
    mix = music[:n] * gain[:, None]
    mix[i_intro:i_intro+len(voice), 0] += voice
    mix[i_intro:i_intro+len(voice), 1] += voice
    mix *= 0.89/max(1e-6, np.max(np.abs(mix)))  # pic ≈ -1,0 dB
    mix_path = f'/tmp/mix-{music_name}'
    write_wav(mix_path, mix)
    # QC interne imprimé
    def rms_db(x): return 20*np.log10(max(1e-9, np.sqrt(np.mean(x**2))))
    print(f'PREMIX {music_name} total={total:.2f}s introRMS={rms_db(mix[:i_intro]):.1f}dB totalRMS={rms_db(mix):.1f}dB pic={20*np.log10(np.max(np.abs(mix))):.1f}dB', flush=True)
    return mix_path, total

def render(out_name, voice_name, scenes, ar, tempo, music_name, bpm, root, festive, seed):
    voice = f'{BASE}/studio-video/voix/{voice_name}'
    mix_path, total = premix(voice, tempo, music_name, bpm, root, festive, seed)
    imgs = [slide(i, *s, ar=ar) for i, s in enumerate(scenes)]
    seg = total/6; inputs = []; filt = []
    for i, p in enumerate(imgs):
        inputs += ['-loop','1','-t',f'{seg:.3f}','-i',p]
        zoom = 'zoom+0.0007' if i % 2 == 0 else 'if(lte(zoom,1.0),1.07,zoom-0.0007)'
        filt.append(f"[{i}:v]scale=1296:2304,zoompan=z='{zoom}':d={int(seg*30)}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=30,format=yuv420p[v{i}]")
    cur = '[v0]'; off = seg-0.6
    for i in range(1, 6):
        out = f'[x{i}]' if i < 5 else '[vout]'
        filt.append(f"{cur}[v{i}]xfade=transition=fade:duration=0.6:offset={off:.3f}{out}")
        cur = out; off += seg-0.6
    out = f'{BASE}/studio-video/videos/{out_name}'
    cmd = ['ffmpeg','-y','-threads','2']+inputs+['-i',mix_path,'-filter_complex',';'.join(filt),
           '-map','[vout]','-map','6:a','-t',f'{total:.3f}','-c:v','libx264','-preset','veryfast','-crf','21',
           '-c:a','aac','-b:a','160k','-ar','44100','-movflags','+faststart',out]
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(r.returncode, out, 'total', round(total,2), flush=True)
    if r.returncode: print(r.stderr[-2500:]); raise SystemExit(1)
    Image.open(imgs[0]).save(out.replace('.mp4','-cover.jpg'), quality=92)
    return total





B1='src/assets/histoires/ben-guerir-01.jpg'; B2='src/assets/histoires/ben-guerir-02.jpg'; B3='src/assets/histoires/ben-guerir-03.jpg'
CB1='Photo Le360 CC BY 3.0 - voix IA'
CB2='Photo SkyeyIncrease CC0 - voix IA'
CB3='Photo Younes CC BY-SA 4.0 - voix IA'
if len(sys.argv)<2 or sys.argv[1]=='ben-guerir': render('ben-guerir-30dec-fr.mp4','ben-guerir-30dec-fr.mp3',[
 (B1,"Aujourd'hui, Ben Guerir\nraconte sa mémoire !",'Festival de Rehamna, 10e édition\n29-31 décembre 2026',CB1),
 (B3,'Le circuit des\nsites historiques',"Aujourd'hui : Sidi Bou Othmane\nJbilet, Ouled Imloul",CB3),
 (B3,'Citernes et\npont Yacoubia','Demain : clôture au bord\nde l\'Oum Er-Rbia',CB3),
 (B2,'Ville du\nphosphate','OCP, bassin du Gantour\n72 km au nord de Marrakech',CB2),
 (B1,'Ville verte\ndu savoir','UM6P fondée en 2013\ncampus inauguré en 2017',CB1),
 (B2,'Abonne-toi !','Prochaine histoire : Safi\nQuelle ville ensuite ?',CB2),
],False,0.98,'ben-guerir-plaine-rehamna.wav',96,98.0,False,301226)

MQ='campagne/hassan-ii-v2-assets/02-interieur-foule.jpg'
HK='campagne/hassan-ii-v2-assets/reel-hakimi.jpg'
AE='campagne/hassan-ii-v2-assets/01-stade-aerien.jpg'
EQ='campagne/hassan-ii-v2-assets/reel-equipe-maroc.jpg'
JU='campagne/hassan-ii-v2-assets/03-joueurs.jpg'
CR_MQ_AR='نموذج توضيحي، ليست صورة، صوت ذكاء اصطناعي'
# Ordre images différent du 29/12 (HK,EQ,JU,AE,MQ,HK) : ici AE,MQ,HK,JU,EQ,MQ
if len(sys.argv)<2 or sys.argv[1]=='campagne': render('finale-2030-capacite-30dec-ar.mp4','finale-2030-capacite-30dec-ar.mp3',[
 (AE,'78297\nأقل من 80000','برنابيو تحت حد الفيفا الأدنى\nحسب صحيفة سبورت',CR_MQ_AR),
 (MQ,'ملعب الحسن الثاني\nالكبير','حوالي 115000 مقعد مخطط\nبنسليمان، 38 كلم من الدار البيضاء',CR_MQ_AR),
 (HK,'نفس النقطة\nالتقنية','أربعة فاصلة ثلاثة من خمسة\nللملاعب الثلاثة، راديو مارس','Photo Bryan Berlin CC BY-SA - AI voice'),
 (JU,'الفيفا لم\nتقرر بعد','النهائي غير محسوم\nاحترام إسبانيا والبرتغال',CR_MQ_AR),
 (EQ,'المغرب يستحق','مرشح قوي والحلم حي\nأسود الأطلس في الدار','Photo Abdelali Bentarki CC BY - AI voice'),
 (MQ,'اشتركوا معنا','هل تكفي السعة؟\nاكتبوا نعم أم لا',CR_MQ_AR),
],True,1.18,'finale-2030-capacite.wav',126,110.0,True,203030)
print('DONE')
