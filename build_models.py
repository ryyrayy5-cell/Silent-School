# Jana models-data.js daripada models/*.json
# Jalankan dari folder repo:  python3 tools/build_models.py
import json, glob, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
specs = {}
for path in sorted(glob.glob(os.path.join(root, 'models', '*.json'))):
    with open(path, encoding='utf-8') as f:
        spec = json.load(f)
    specs[spec['name']] = spec
out = os.path.join(root, 'models-data.js')
with open(out, 'w', encoding='utf-8') as f:
    f.write('/* JANA OTOMATIK daripada models/*.json — jangan edit secara manual (jalankan tools/build_models.py) */\n')
    f.write('const MODEL_SPECS=' + json.dumps(specs, ensure_ascii=False, indent=1) + ';\n')
print('ditulis', out, '->', ', '.join(specs.keys()))
