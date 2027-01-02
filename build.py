"""Generate the single PowerLoop Extra Home Assistant resource (no external assets)."""
from pathlib import Path
import base64
import json

root = Path(__file__).resolve().parent
src = root / 'src'
art = {
    p.stem: 'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode()
    for p in sorted((src / 'art').glob('*.webp'))
}
assert set(art) == {'suv', 'sedan', 'compact', 'sport'}
charge = (src / 'powerloop-charge-card.js').read_text()
assert charge.count('/*__ART__*/{}') == 1
charge = charge.replace('/*__ART__*/{}', json.dumps(art, separators=(',', ':')))
core = (src / 'powerloop-extra-core.js').read_text()
(root / 'dist' / 'powerloop-extra.js').write_text(core.rstrip() + '\n\n' + charge)
