import sys, subprocess
from pocketsphinx import Decoder
for f in sys.argv[1:]:
    subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',f,'-ar','16000','-ac','1','-f','s16le','/tmp/m.raw'],check=True)
    dur=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip()
    print('=====',f.split('/')[-1],'dur',dur)
    d=Decoder(samprate=16000); d.start_utt(); d.process_raw(open('/tmp/m.raw','rb').read(), full_utt=True); d.end_utt()
    line=''
    for s in d.seg():
        w=s.word
        if w in ('<s>','</s>','<sil>','[NOISE]','[SPEECH]'):
            if line: print(line); line=''
            continue
        if not line: line=f'{s.start_frame/100:6.2f} '
        line+=w.split('(')[0]+' '
    if line: print(line)
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-35dB:d=0.45','-f','null','-'],capture_output=True,text=True).stderr
    import re; print('silences:',' '.join(f"{float(a):.2f}-{float(b):.2f}" for a,b in zip(re.findall(r'silence_start: ([\d.]+)',r),re.findall(r'silence_end: ([\d.]+)',r))))
