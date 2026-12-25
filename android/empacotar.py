from pathlib import Path
import sys
root=Path(__file__).resolve().parent
source=(root/'janela.py').read_text(encoding='utf-8')
data=(root/'index.html').read_bytes()
source=source.replace('def check():','HTML = '+repr(data)+'\n\ndef check():')
source+='\n'+''.join('# '+line+'\n' for line in (root/'LICENCAS.txt').read_text(encoding='utf-8').splitlines())
Path(sys.argv[1] if len(sys.argv)>1 else 'CubeLab-1.1.0.pyw').write_text(source,encoding='utf-8')
