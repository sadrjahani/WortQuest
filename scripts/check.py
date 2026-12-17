from pathlib import Path
from html.parser import HTMLParser
import subprocess, tempfile
class Parser(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=[]; self.scripts=[]; self.active=False
    def handle_starttag(self, tag, attrs):
        attrs=dict(attrs)
        if 'id' in attrs: self.ids.append(attrs['id'])
        if tag=='script' and 'src' not in attrs: self.active=True; self.scripts.append('')
    def handle_endtag(self, tag):
        if tag=='script': self.active=False
    def handle_data(self, data):
        if self.active: self.scripts[-1]+=data
root=Path(__file__).resolve().parents[1]
p=Parser(); p.feed((root/'index.html').read_text(encoding='utf-8'))
assert len(p.ids)==len(set(p.ids)), 'Duplicate HTML IDs'
assert {'game','mode','language','file','start','feedback','stop'} <= set(p.ids)
assert p.scripts, 'Missing script'
with tempfile.TemporaryDirectory() as d:
    for i, script in enumerate(p.scripts):
        path=Path(d)/f'{i}.js'; path.write_text(script,encoding='utf-8'); subprocess.run(['node','--check',str(path)],check=True)
print('PASS: unique HTML IDs, required controls, inline JS syntax (not browser tests)')
