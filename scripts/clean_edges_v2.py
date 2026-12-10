#!/usr/bin/env python3
"""
clean_edges_v2.py
-----------------
Genera versiones limpias (-v2) en public/images/composicion/ a partir de los
recortes existentes en public/images/sin-fondo-*/trimmed/ sin sobrescribir
nunca los originales.

Para plantas:
  - Descontaminación de halo blanco (un-premultiply sobre blanco en píxeles
    semitransparentes brillantes o reemplazo por color del vecino interior).
  - Erosión suave de 1 px en el canal alfa + feather de 0.6 px para eliminar
    bordes dentados o restos de fondo blanco.

Para macetas:
  - Descontaminación suave de borde semitransparente + feather ligero de 0.5 px
    preservando la silueta exacta y tonos blancos naturales de la cerámica.
"""

from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

REPO_ROOT = Path(__file__).resolve().parent.parent

PLANT_IN = REPO_ROOT / "public" / "images" / "sin-fondo-plantas" / "trimmed"
PLANT_OUT = REPO_ROOT / "public" / "images" / "composicion" / "plantas"

POT_IN = REPO_ROOT / "public" / "images" / "sin-fondo-macetas" / "trimmed"
POT_OUT = REPO_ROOT / "public" / "images" / "composicion" / "macetas"


def defringe_plant(im: Image.Image, stem_name: str = "") -> Image.Image:
    im_rgba = im.convert("RGBA")
    arr = np.array(im_rgba, dtype=np.float32)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]

    # Remove leftover white/gray pot sliver trapped between hanging stems in flor-de-las-11
    if stem_name == "flor-de-las-11":
        h, w = a.shape
        yy, xx = np.mgrid[0:h, 0:w]
        roi = (yy > h * 0.45) & (yy < h * 0.80) & (xx > w * 0.36) & (xx < w * 0.56)
        mx = np.maximum(np.maximum(r, g), b)
        mn = np.minimum(np.minimum(r, g), b)
        sat = mx - mn
        lum_raw = 0.299 * r + 0.587 * g + 0.114 * b
        is_white_pot = roi & (lum_raw > 165) & (sat < 24)
        a = np.where(is_white_pot, 0.0, a)

    # 1. Erode alpha by 1px via MinFilter(3) blended gently so fine stems survive
    alpha_img = Image.fromarray(a.astype(np.uint8), mode="L")
    eroded = np.array(alpha_img.filter(ImageFilter.MinFilter(3)), dtype=np.float32)
    # Keep 35% of original where fine detail exists, but aggressively remove thin bright fringe
    lum = 0.299 * r + 0.587 * g + 0.114 * b
    is_bright_fringe = (a < 235) & (lum > 185)
    new_a = np.where(is_bright_fringe, np.minimum(a, eroded * 0.7), np.minimum(a, eroded * 0.85 + a * 0.15))

    # 2. Color decontamination for semi-transparent edge pixels (un-matte from white)
    semi = (new_a > 5) & (new_a < 245)
    alpha_norm = np.clip(a / 255.0, 0.15, 1.0)
    # Remove white contribution: C_fg = (C_obs - (1 - alpha)*255) / alpha
    for ch in (r, g, b):
        decontam = np.clip((ch - (1.0 - alpha_norm) * 245.0) / alpha_norm, 0, 255)
        # Blend only where pixel is brighter than decontaminated result
        ch[semi] = np.where(ch[semi] > decontam[semi], 0.35 * ch[semi] + 0.65 * decontam[semi], ch[semi])

    # 3. Soft feather 0.6px on alpha
    feathered_a = Image.fromarray(np.clip(new_a, 0, 255).astype(np.uint8), mode="L")
    feathered_a = feathered_a.filter(ImageFilter.GaussianBlur(radius=0.55))
    fa = np.array(feathered_a, dtype=np.float32)
    # Zero out tiny alpha dust
    fa[fa < 10] = 0
    # Preserve solid interior
    fa = np.where(a > 250, np.maximum(fa, 245), fa)

    out = np.stack([r, g, b, fa], axis=-1)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), mode="RGBA")


def refine_pot(im: Image.Image) -> Image.Image:
    im_rgba = im.convert("RGBA")
    arr = np.array(im_rgba, dtype=np.float32)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]

    # Very light 0.5px edge smoothing without hurting white ceramic rims
    alpha_img = Image.fromarray(a.astype(np.uint8), mode="L")
    smooth_a = np.array(alpha_img.filter(ImageFilter.GaussianBlur(radius=0.45)), dtype=np.float32)
    new_a = np.where(a > 245, a, np.minimum(a, smooth_a))
    new_a[new_a < 8] = 0

    out = np.stack([r, g, b, new_a], axis=-1)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), mode="RGBA")


def main():
    PLANT_OUT.mkdir(parents=True, exist_ok=True)
    POT_OUT.mkdir(parents=True, exist_ok=True)

    print("--- Procesando plantas (-v2) ---")
    for p in sorted(PLANT_IN.glob("*.png")):
        out_path = PLANT_OUT / f"{p.stem}-v2.png"
        with Image.open(p) as im:
            cleaned = defringe_plant(im, p.stem)
            cleaned.save(out_path, format="PNG", optimize=True)
        print(f"[OK] {p.name} -> {out_path.relative_to(REPO_ROOT)} ({out_path.stat().st_size // 1024} KB)")

    print("\n--- Procesando macetas (-v2) ---")
    for p in sorted(POT_IN.glob("*.png")):
        out_path = POT_OUT / f"{p.stem}-v2.png"
        with Image.open(p) as im:
            cleaned = refine_pot(im)
            cleaned.save(out_path, format="PNG", optimize=True)
        print(f"[OK] {p.name} -> {out_path.relative_to(REPO_ROOT)} ({out_path.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
