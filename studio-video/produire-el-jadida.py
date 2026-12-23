#!/usr/bin/env python3
# Production 23/12/2026 : El Jadida FR/EN/AR + Campagne Finale 2030 FR « Trois pays, une fête »
# Musiques originales nouvelles : « Reflet de Mazagan » (calme) et « Fête des trois rives » (festive)
import os, subprocess, wave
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
        while d.textlength(line, font=ff) > 880 and ff.size > 24:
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
    center(d, H-135, credit, font(27, ar), (235,235,235), 4, ar)
    p = f'/tmp/slide-{os.path.basename(path)}-{idx}-{abs(hash((title,sub)))%99999}.jpg'
    im.save(p, quality=92)
    return p

def music(dur, name, bpm, root, festive):
    sr = 44100; n = int(sr*dur); t = np.arange(n)/sr; beat = 60/bpm
    scale = [1, 9/8, 5/4, 4/3, 3/2, 5/3, 15/8, 2]
    mix = np.zeros(n); rng = np.random.default_rng(23012 if festive else 91223)
    if festive:
        noise = rng.standard_normal(n); k = 300
        crowd = np.convolve(noise, np.ones(k)/k, mode='same')*8
        mix += crowd*0.035*(0.4+0.6*(0.5+0.5*np.sin(2*np.pi*t/dur*3-1))**2)
    def add(start, freq, length, amp, kind='pluck'):
        i0 = int(start*sr); i1 = min(n, i0+int(length*sr))
        if i0 >= n: return
        tt = np.arange(i1-i0)/sr
        if kind == 'pluck':
            env = np.exp(-tt*6); sig = np.sin(2*np.pi*freq*tt)+0.4*np.sin(4*np.pi*freq*tt)+0.18*np.sin(6*np.pi*freq*tt)
        elif kind == 'string':
            env = np.minimum(1, tt*5)*np.exp(-tt*1.2); sig = np.sin(2*np.pi*freq*tt)+0.3*np.sin(4*np.pi*freq*tt+0.4)
        elif kind == 'bass':
            env = np.exp(-tt*4); sig = np.sin(2*np.pi*freq*tt)+0.3*np.sin(4*np.pi*freq*tt)
        elif kind == 'drum':
            env = np.exp(-tt*18); sig = np.sin(2*np.pi*freq*np.exp(-tt*8)*tt)
        else:
            env = np.exp(-tt*26); sig = rng.standard_normal(len(tt))*0.6
        mix[i0:i1] += amp*env*sig
    bars = int(dur/beat/4)+1
    prog = [0, 3, 4, 5] if festive else [0, 5, 3, 4]
    for bar in range(bars):
        bt = bar*4*beat; deg = prog[bar % 4]; base = root*scale[deg]
        inten = min(1, 0.55+bar/max(1, bars)*0.55)
        if festive:
            for s in [0, 1, 2, 3]: add(bt+s*beat, base/2, beat*0.8, 0.3*inten, 'bass')
            for s, f, a in [(0,80,0.9),(0.5,260,0.35),(1,300,0.3),(1.5,80,0.75),(2,260,0.35),(2.5,80,0.85),(3,320,0.4),(3.5,260,0.35)]:
                add(bt+s*beat, f, 0.24, a*0.45*inten, 'drum')
            for s in [1, 3]: add(bt+s*beat, 0, 0.14, 0.11*inten, 'clap')
            seq = [4, 7, 5, 4, 2, 4, 7, 5]
            for i, s in enumerate(np.arange(0, 4, 0.5)):
                dgr = seq[(i+bar) % len(seq)]
                add(bt+s*beat, base*4*(scale[dgr % 7]*(2 if dgr >= 7 else 1)), beat*0.5, 0.09*inten, 'pluck')
        else:
            # arpèges calmes effet eau, 3 temps ressentis
            for s in [0, 2]: add(bt+s*beat, base/2, beat*1.6, 0.22*inten, 'bass')
            for s, f, a in [(0,90,0.5),(2,220,0.22)]:
                add(bt+s*beat, f, 0.3, a*0.4*inten, 'drum')
            seq = [7, 5, 4, 2, 4, 5]
            for i, s in enumerate([0, 0.66, 1.33, 2, 2.66, 3.33]):
                dgr = seq[(i+bar) % len(seq)]
                add(bt+s*beat, base*4*(scale[dgr % 7]*(2 if dgr >= 7 else 1)), beat*0.9, 0.085*inten, 'pluck')
        for iv in [0, 2, 4]:
            add(bt, base*2*scale[(deg+iv) % 7]*(2 if deg+iv >= 7 else 1), 4*beat, 0.04*inten, 'string')
    for iv in [0, 2, 4, 7]:
        add(dur-3.5, root*2*scale[iv % 7]*(2 if iv >= 7 else 1), 3.5, 0.08, 'string')
    mix *= 0.85/max(1e-6, np.max(np.abs(mix)))
    delay = int(sr*0.011)
    stereo = np.stack([mix, np.roll(mix, delay)*0.92], axis=1)
    p = f'{BASE}/studio-video/musique/{name}'
    with wave.open(p, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((stereo*32767).astype(np.int16).tobytes())
    return p

def render(out_name, voice_name, scenes, ar, tempo, music_name, bpm, root, festive):
    voice = f'{BASE}/studio-video/voix/{voice_name}'
    vd = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',voice]))
    total = vd/tempo + 3.0
    print(out_name, 'voice', vd, 'total', round(total,1), flush=True)
    mus = music(total, music_name, bpm, root, festive)
    imgs = [slide(i, *s, ar=ar) for i, s in enumerate(scenes)]
    seg = total/6; inputs = []; filt = []
    for i, p in enumerate(imgs):
        inputs += ['-loop','1','-t',f'{seg:.3f}','-i',p]
        zoom = 'zoom+0.0013' if i % 2 == 0 else 'if(lte(zoom,1.0),1.13,zoom-0.0013)'
        filt.append(f"[{i}:v]scale=1296:2304,zoompan=z='{zoom}':d={int(seg*30)}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=1080x1920:fps=30,format=yuv420p[v{i}]")
    cur = '[v0]'; off = seg-0.6
    for i in range(1, 6):
        out = f'[x{i}]' if i < 5 else '[vout]'
        filt.append(f"{cur}[v{i}]xfade=transition=fade:duration=0.6:offset={off:.3f}{out}")
        cur = out; off += seg-0.6
    out = f'{BASE}/studio-video/videos/{out_name}'
    fc = ';'.join(filt) + f';[6:a]atempo={tempo},loudnorm=I=-16:TP=-1.5,adelay=1200|1200,apad[va];[7:a]volume=0.28,afade=t=out:st={total-2:.2f}:d=2[ma];[va][ma]amix=inputs=2:duration=first:dropout_transition=0[aout]'
    cmd = ['ffmpeg','-y','-threads','2']+inputs+['-i',voice,'-i',mus,'-filter_complex',fc,'-map','[vout]','-map','[aout]','-t',f'{total:.3f}','-c:v','libx264','-preset','veryfast','-crf','21','-c:a','aac','-b:a','160k','-movflags','+faststart',out]
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(r.returncode, out, flush=True)
    if r.returncode: print(r.stderr[-2500:])
    Image.open(imgs[0]).save(out.replace('.mp4','-cover.jpg'), quality=92)
    return total

P1='src/assets/histoires/el-jadida-03.jpg'; P2='src/assets/histoires/el-jadida-01.jpg'; P3='src/assets/histoires/el-jadida-02.jpg'
CR_FR='Photos libres créditées • Voix IA'
CR_EN='Free photos credited • AI voice'
CR_AR='صور حرة موثقة • صوت ذكاء اصطناعي'

render('el-jadida-fr.mp4','el-jadida-fr.mp3',[
 (P1,'El Jadida','Mazagan la cité portugaise',CR_FR),
 (P3,'Remparts en étoile','Chef-d’œuvre de la Renaissance',CR_FR),
 (P2,'La citerne portugaise','Une cathédrale de lumière',CR_FR),
 (P2,'Les arches se reflètent','dans l’eau, sous les remparts',CR_FR),
 (P1,'1769 : Mazagan\nredevient marocaine','UNESCO depuis 2004',CR_FR),
 (P3,'Abonne-toi !','Prochaine : Ouzoud\nQuelle ville ensuite ?',CR_FR),
],False,0.82,'el-jadida-reflet-mazagan.wav',84,110.0,False)

render('el-jadida-en.mp4','el-jadida-en.mp3',[
 (P1,'El Jadida','Mazagan the Portuguese city',CR_EN),
 (P3,'Star-shaped ramparts','A Renaissance masterpiece',CR_EN),
 (P2,'The Portuguese cistern','A cathedral of light',CR_EN),
 (P2,'Arches reflected','in the water, beneath the walls',CR_EN),
 (P1,'1769: Mazagan\nbecomes Moroccan again','UNESCO since 2004',CR_EN),
 (P3,'Subscribe!','Next: Ouzoud\nWhich city next?',CR_EN),
],False,0.82,'el-jadida-reflet-mazagan.wav',84,110.0,False)

render('el-jadida-ar.mp4','el-jadida-ar.mp3',[
 (P1,'الجديدة','مازاغان المدينة البرتغالية',CR_AR),
 (P3,'أسوار على شكل نجمة','تحفة من عصر النهضة',CR_AR),
 (P2,'الصهريج البرتغالي','كاتدرائية من الضوء',CR_AR),
 (P2,'الأقواس تنعكس','في الماء تحت الأسوار',CR_AR),
 (P1,'سنة 1769\nعادت مازاغان مغربية','اليونسكو منذ 2004',CR_AR),
 (P3,'اشترك معنا!','الحكاية المقبلة: أوزود\nما هي المدينة المقبلة؟',CR_AR),
],True,0.98,'el-jadida-reflet-mazagan.wav',84,110.0,False)

# Campagne : maquette étiquetée + vraies photos football libres
M='campagne/hassan-ii-v2-assets/04-exterieur-nuit.jpg'
E='campagne/hassan-ii-v2-assets/reel-equipe-maroc.jpg'
S='campagne/hassan-ii-v2-assets/reel-stade-moulay-abdellah.jpg'
render('finale-2030-trois-pays-fr.mp4','finale-2030-trois-pays-fr.mp3',[
 (E,'Trois pays, une fête !','Maroc • Espagne • Portugal 2030','Photo libre créditée • Voix IA'),
 (S,'Finale : 21 juillet 2030','Le stade ? FIFA pas encore décidé','Photo libre créditée • Voix IA'),
 (M,'Grand Stade Hassan II','Benslimane, ~115 000 places prévues','Maquette illustrée — pas une photo • Voix IA'),
 (E,'Candidat pour la finale','Dans le respect de l’Espagne\net du Portugal','Photo libre créditée • Voix IA'),
 (S,'L’hospitalité marocaine','pour les fans du monde entier','Photo libre créditée • Voix IA'),
 (M,'Abonne-toi !','Avec qui tu veux\nvivre cette fête ?','Maquette illustrée — pas une photo • Voix IA'),
],False,0.98,'finale-2030-fete-trois-rives.wav',118,98.0,True)
print('DONE')
