from pathlib import Path
from base64 import b64encode
d=Path(__file__).parent
html=(d/'template.html').read_text().replace('__GUIDE_CSS__',(d/'guide.css').read_text())
js=(d/'game.js').read_text().replace('__EXTENSION__',(d/'chapters.js').read_text())
js=js.replace('__GUIDE_SCRIPT__',(d/'guide.js').read_text())
names=['workshop','courtyard','agora','tablet','lane','house','store','kerameikos','final','second','marketdusk','kallias','extratablets']
for name in names:
    js=js.replace('__'+name.upper()+'__','data:image/webp;base64,'+b64encode((d/(name+'.webp')).read_bytes()).decode())
assert '__WORKSHOP__' not in js and '__EXTENSION__' not in js
out=d.parent/'index.html'
out.write_text(html.replace('__SCRIPT__',js))
print(out,out.stat().st_size)
