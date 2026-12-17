"""Write the Node program main.mjs, shipped beside this file, as the entry text."""
import os

here = os.path.dirname(os.path.abspath(__file__))
out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"

with open(os.path.join(here, "main.mjs"), encoding="utf-8") as fh:
    text = fh.read()
if not 0 < len(text) <= 1000:
    raise SystemExit("main.mjs must be 1 to 1000 characters, not %d" % len(text))
with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as fh:
    fh.write(text)
