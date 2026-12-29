from pathlib import Path
from html.parser import HTMLParser
import subprocess, tempfile, json, re, sys, hashlib, zipfile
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
subprocess.run(['node', '--test', str(root/'scripts/grammar_endings.test.cjs'), str(root/'scripts/activity_runtime.test.cjs'), str(root/'scripts/activity_hub.test.cjs'), str(root/'scripts/ruhig.test.cjs'), str(root/'scripts/lexicon.test.cjs'), str(root/'scripts/p3.test.cjs'), str(root/'scripts/sentence.test.cjs'), str(root/'scripts/near.test.cjs'), str(root/'scripts/edit.test.cjs'), str(root/'scripts/regroup.test.cjs'), str(root/'scripts/today.test.cjs'), str(root/'scripts/answer.test.cjs'), str(root/'scripts/session.test.cjs'), str(root/'scripts/navigation.test.cjs'), str(root/'scripts/study.test.cjs'), str(root/'scripts/private_import.test.cjs'), str(root/'scripts/library.test.cjs'), str(root/'scripts/import_guide.test.cjs')], check=True)

# Validate presentation metadata against every pack and the standalone fallback.
html=(root/'index.html').read_text(encoding='utf-8')
library=root/'data/library'
manifest=json.loads((library/'manifest.json').read_text(encoding='utf-8'))
assert manifest['version']==2
review_candidate=manifest.get('releaseStatus')=='local-review-candidate' and manifest.get('reviewRequired') is True
expected_status='reviewed-candidate' if review_candidate else 'original-demo'
if '--require-public' in sys.argv and review_candidate:
    raise SystemExit('PUBLIC RELEASE BLOCKED: catalogue rights review is pending.')
embedded=json.loads(re.search(r'^const bundledCatalog=(.*);$',html,re.M)[1])
catalog=[]; entries=[]
for pack in manifest['lessons']:
    data=json.loads((library/pack['path']).read_text(encoding='utf-8'))
    assert len(data)==pack['count'] and data
    assert all(w['l']==pack['lessonKey'] and w['sourceType']=='library' for w in data)
    assert re.fullmatch(r'[ABC][12]\+?',pack['level'])
    assert pack['title'].strip() and pack['rightsStatus']==expected_status and pack['provenance'].strip()
    assert type(pack.get('topicOrder')) is int and 0 <= pack['topicOrder'] <= 2**53-1, 'Invalid topic display order'
    catalog.append({key:pack[key] for key in ('lessonKey','level','title','topicOrder')})
    entries.extend(data)
assert len({p['id'] for p in manifest['lessons']})==len(catalog)
assert len({p['lessonKey'] for p in catalog})==len(catalog)
assert len({(p['level'],p['title']) for p in catalog})==len(catalog)
topic_ranks={}
for pack in catalog:
    topic=(pack['level'],pack['title'].split(' · ',1)[0].strip().casefold())
    assert topic_ranks.setdefault(topic,pack['topicOrder'])==pack['topicOrder'], 'Inconsistent topic order within a group'
assert embedded==catalog, 'Standalone catalog must match manifest'
fallback=json.loads(re.search(r'^let readyWords=(\[.*?\]);',html,re.M)[1])
assert fallback==entries, 'Standalone vocabulary must match library packs'
print(f'PASS: thematic catalog, {len(catalog)} packs, {len(entries)} entries, offline parity')
if not review_candidate:
    assert manifest.get('catalogueGeneration') == 'independent-v1', 'Unexpected catalogue generation'
    origins = {p['lessonKey']: p.get('contentOrigin') for p in manifest['lessons']}
    assert all(isinstance(origins[p['lessonKey']], str) and origins[p['lessonKey']].startswith('wortquest-independent-') and p.get('license') == 'CC-BY-SA-4.0' and 'sourceDigests' not in p for p in manifest['lessons']), 'Unexpected public origin/metadata'
    ids = [w.get('id', '') for w in entries]
    assert len(set(ids)) == len(ids) and all(re.fullmatch(r'wq[0-9]+-[0-9a-f]{16}', i) for i in ids), 'Missing or duplicate independent record ID'
    assert all(w.get('contentOrigin') == origins[w['l']] and all(isinstance(w.get(k), str) and w[k].strip() for k in ('w','fa','en','def','ex')) for w in entries), 'Incomplete or mixed public records'
    print('PASS: independent generation metadata, new unique IDs, complete bilingual fields (not legal clearance)')


# Explicit publication boundary: no extra unreviewed vocabulary files or private import payloads.
paths={str((library/pack['path']).resolve()) for pack in manifest['lessons']}
actual={str(file.resolve()) for file in library.rglob('*.json') if file.name!='manifest.json'}
assert actual==paths, 'Unexpected library packs outside the public catalog'
for file in root.rglob('*.private-library.json'):
    if not any(part in ('.git','.venv','node_modules') for part in file.relative_to(root).parts):
        raise AssertionError(f'Private library file inside public project: {file.name}')
print('PASS: catalog provenance status and private-file exclusion')
if review_candidate:
    assert manifest.get('sourceDigest') and manifest.get('reviewSummary')
    print('REVIEW ONLY: public redistribution clearance pending; do not deploy.')

# The only spreadsheet allowed in a public release is the project-authored template.
template = root / 'examples/WortQuest-Vocabulary-Template.xlsx'
assert template.is_file() and hashlib.sha256(template.read_bytes()).hexdigest() == 'a2aa3ebe6f7150306b6def8e772e61a3c49a38923216afa40df7661a4f5dd2a8', 'Template missing or changed; review its provenance'
with zipfile.ZipFile(template) as workbook:
    assert workbook.testzip() is None and 'xl/workbook.xml' in workbook.namelist()
for file in root.rglob('*'):
    if not file.is_file() or any(part in ('.git','.venv','node_modules','__pycache__') for part in file.relative_to(root).parts):
        continue
    if file.suffix.lower() in ('.xlsx','.xls','.xlsm','.csv','.pdf'):
        assert file == template, f'Unexpected document or vocabulary file: {file.relative_to(root)}'
    assert not file.name.lower().endswith(('.private-library.json','backup.json')), f'Private data inside public project: {file.relative_to(root)}'
print('PASS: starter workbook allowlist and private-document exclusion')
