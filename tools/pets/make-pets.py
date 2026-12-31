"""Makes the app's pet pictures from the owner's originals (needs Pillow): python3 tools/pets/make-pets.py

originals/<pet>-<happy|normal|sad>.webp or .png, 1024 x 1024, transparent, the same pose in all three. Out, in src/assets/pets/:
<name>.webp, the whole pet, and <name>-face.webp, its head for the circle in the header."""
from pathlib import Path
from PIL import Image

HERE = Path(__file__).parent
OUT = HERE.parent.parent / "src/assets/pets"
BODY, BODY_SIZE = (232, 82, 794, 958), (411, 640)  # what to cut out (left, top, right, bottom), its size in the app
FACE, FACE_SIZE = (242, 70, 782, 610), (216, 216)

OUT.mkdir(parents=True, exist_ok=True)
for f in sorted((HERE / "originals").glob("*-*.*")):
    im = Image.open(f).convert("RGBA")
    im.putalpha(im.getchannel("A").point(lambda a: 0 if a < 8 else a))  # specks left by the background's removal
    for box, size, name in ((BODY, BODY_SIZE, f.stem), (FACE, FACE_SIZE, f"{f.stem}-face")):
        im.crop(box).resize(size, Image.LANCZOS).save(OUT / f"{name}.webp", quality=86, method=6)
