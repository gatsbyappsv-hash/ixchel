#!/usr/bin/env python3
"""
generate_soil.py
----------------
Genera sprites PNG deterministas de tierra (base con montículo + labio frontal
con arenilla para rosetas) en `public/images/composicion/tierra/` para cada
apertura real de maceta, y escribe sus cajas delimitadoras normalizadas (0–1)
en `src/data/soilBounds.json`.

Características:
- Paleta marrón cálido centralizada en `SOIL_PALETTE` (sin grises ni negro puro).
- Forma real de cada apertura (`ellipse` o `polygon` en perspectiva).
- Montículo convexo en el centro + oclusión suave en paredes interiores.
- Granulado orgánico determinista (semilla fija por maceta) + 8–12 partículas
  claras de arenilla/perlita en el sprite de labio para rosetas.
- Peso total optimizado muy por debajo de 200 KB.
"""

from pathlib import Path
import json
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

REPO_ROOT = Path(__file__).resolve().parent.parent
POT_DIR = REPO_ROOT / "public" / "images" / "composicion" / "macetas"
OUT_DIR = REPO_ROOT / "public" / "images" / "composicion" / "tierra"
JSON_OUT = REPO_ROOT / "src" / "data" / "soilBounds.json"

# Paleta única ajustable (Supuesto 1 / Parte A3: rango cálido #3a2a1f – #5b4331)
SOIL_PALETTE = {
    "wall_ao":   (44, 30, 20),    # #2c1e14 — oclusión profunda junto a pared trasera/lateral
    "base_dark": (58, 42, 31),    # #3a2a1f — marrón cálido oscuro
    "mid":       (78, 57, 41),    # #4e3929 — sustrato medio
    "mound_lit": (95, 70, 51),    # #5f4633 — lomo iluminado del montículo
    "grain_lo":  (41, 29, 20),    # granos orgánicos oscuros
    "grain_hi":  (114, 86, 64),   # fibra y granos cálidos claros
    "pebble_1":  (164, 141, 114), # arenilla / perlita clara natural
    "pebble_2":  (136, 113, 88),  # piedrecita cálida natural
}

# Definición geométrica real por slot (coordenadas normalizadas 0–1 sobre el PNG recortado)
SLOT_SPECS = [
    {
        "key": "maceta-auto-retro",
        "pot_file": "carro-sin-fondo-v2.png",
        "shape": "polygon",
        "seed": 101,
        "mound_lift": 0.022,
        "lip_center_y": 0.074,
        "lip_height": 0.044,
        "points": [
            (0.115, 0.068), (0.145, 0.036), (0.28, 0.022), (0.48, 0.016),
            (0.64, 0.026), (0.70, 0.052), (0.68, 0.082), (0.58, 0.100),
            (0.41, 0.114), (0.23, 0.104), (0.125, 0.084),
        ],
    },
    {
        "key": "combo-cestas-trenzadas__large",
        "pot_file": "canastas-v2.png",
        "shape": "ellipse",
        "seed": 202,
        "mound_lift": 0.032,
        "lip_center_y": 0.228,
        "lip_height": 0.088,
        "ellipse": (0.310, 0.178, 0.252, 0.120),
    },
    {
        "key": "combo-cestas-trenzadas__small",
        "pot_file": "canastas-v2.png",
        "shape": "ellipse",
        "seed": 203,
        "mound_lift": 0.028,
        "lip_center_y": 0.555,
        "lip_height": 0.078,
        "ellipse": (0.760, 0.508, 0.195, 0.110),
    },
    {
        "key": "maceta-vasija-curva",
        "pot_file": "maceta-vasija-curva-v2.png",
        "shape": "polygon",
        "seed": 303,
        "mound_lift": 0.030,
        "lip_center_y": 0.295,
        "lip_height": 0.095,
        "points": [
            (0.11, 0.24), (0.17, 0.17), (0.32, 0.135), (0.52, 0.130),
            (0.72, 0.145), (0.85, 0.195), (0.885, 0.255), (0.78, 0.295),
            (0.62, 0.375), (0.42, 0.335), (0.24, 0.365), (0.14, 0.300),
        ],
    },
    {
        "key": "maceta-vasija-estilo-barro",
        "pot_file": "maceta-vasija-estilo-barro-colgante-v2.png",
        "shape": "ellipse",
        "seed": 404,
        "mound_lift": 0.022,
        "lip_center_y": 0.138,
        "lip_height": 0.052,
        "ellipse": (0.500, 0.104, 0.332, 0.072),
    },
    {
        "key": "maceta-carrito-van-retro",
        "pot_file": "maceta-carrito-van-retro-v2.png",
        "shape": "polygon",
        "seed": 505,
        "mound_lift": 0.020,
        "lip_center_y": 0.098,
        "lip_height": 0.044,
        "points": [
            (0.168, 0.098), (0.23, 0.066), (0.44, 0.044), (0.68, 0.032),
            (0.825, 0.042), (0.845, 0.072), (0.76, 0.098), (0.58, 0.118),
            (0.34, 0.132), (0.20, 0.122),
        ],
    },
    {
        "key": "florero-pata-de-gato",
        "pot_file": "florero-pata-de-gato-v2.png",
        "shape": "polygon",
        "seed": 606,
        "mound_lift": 0.016,
        "lip_center_y": 0.046,
        "lip_height": 0.032,
        "points": [
            (0.22, 0.056), (0.31, 0.026), (0.50, 0.016), (0.69, 0.026),
            (0.78, 0.058), (0.66, 0.072), (0.50, 0.076), (0.34, 0.072),
        ],
    },
    {
        "key": "maceta-casa-hongo",
        "pot_file": "maceta-casa-hongo-encantada-v2.png",
        "shape": "polygon",
        "seed": 707,
        "mound_lift": 0.018,
        "lip_center_y": 0.082,
        "lip_height": 0.036,
        "points": [
            (0.285, 0.064), (0.34, 0.034), (0.495, 0.022), (0.65, 0.034),
            (0.708, 0.064), (0.65, 0.098), (0.495, 0.110), (0.34, 0.098),
        ],
    },
    {
        "key": "maceta-concha-organica",
        "pot_file": "maceta-concha-organica-v2.png",
        "shape": "polygon",
        "seed": 808,
        "mound_lift": 0.030,
        "lip_center_y": 0.390,
        "lip_height": 0.115,
        "points": [
            (0.08, 0.29), (0.14, 0.17), (0.30, 0.125), (0.50, 0.145),
            (0.67, 0.21), (0.72, 0.30), (0.62, 0.39), (0.51, 0.50),
            (0.38, 0.52), (0.26, 0.43), (0.13, 0.39),
        ],
    },
    {
        "key": "maceta-corazon",
        "pot_file": "corazon-v2.png",
        "shape": "polygon",
        "seed": 909,
        "mound_lift": 0.030,
        "lip_center_y": 0.425,
        "lip_height": 0.125,
        "points": [
            (0.12, 0.29), (0.22, 0.17), (0.36, 0.165), (0.485, 0.215),
            (0.61, 0.165), (0.75, 0.18), (0.86, 0.29), (0.78, 0.42),
            (0.64, 0.50), (0.49, 0.55), (0.33, 0.50), (0.18, 0.41),
        ],
    },
    {
        "key": "maceta-tetera",
        "pot_file": "tetera-v2.png",
        "shape": "ellipse",
        "seed": 1010,
        "mound_lift": 0.022,
        "lip_center_y": 0.146,
        "lip_height": 0.056,
        "ellipse": (0.505, 0.112, 0.242, 0.078),
    },
]


def smooth_polygon(pts, subdivisions=3):
    """Chaikin corner-cutting para bordes redondeados orgánicos en perspectiva."""
    p = list(pts)
    for _ in range(subdivisions):
        nxt = []
        n = len(p)
        for i in range(n):
            a = p[i]
            b = p[(i + 1) % n]
            nxt.append((0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]))
            nxt.append((0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]))
        p = nxt
    return p


def build_base_mask(w: int, h: int, spec: dict, rng: np.random.Generator) -> tuple[np.ndarray, tuple[float, float, float, float]]:
    """Crea la máscara alfa (0..1) de la apertura + montículo convexo superior."""
    mask_img = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask_img)

    if spec["shape"] == "ellipse":
        cx, cy, rx, ry = spec["ellipse"]
        bbox = [
            (cx - rx) * w,
            (cy - ry) * h,
            (cx + rx) * w,
            (cy + ry) * h,
        ]
        draw.ellipse(bbox, fill=255)
        bounds = (cx, cy, rx, ry)
    else:
        sm = smooth_polygon(spec["points"], subdivisions=3)
        px_pts = [(x * w, y * h) for x, y in sm]
        draw.polygon(px_pts, fill=255)
        xs = [p[0] for p in sm]
        ys = [p[1] for p in sm]
        cx = (min(xs) + max(xs)) * 0.5
        cy = (min(ys) + max(ys)) * 0.5
        rx = (max(xs) - min(xs)) * 0.5
        ry = (max(ys) - min(ys)) * 0.5
        bounds = (cx, cy, rx, ry)

    # Añadir domo/montículo convexo en la parte central superior (A2: sube ~14-18% de ry)
    cx, cy, rx, ry = bounds
    lift = spec["mound_lift"]
    mound_rx = rx * 0.74
    mound_ry = ry * 0.78 + lift * 0.75
    mound_cy = cy - lift * 0.65
    draw.ellipse(
        [
            (cx - mound_rx) * w,
            (mound_cy - mound_ry) * h,
            (cx + mound_rx) * w,
            (mound_cy + mound_ry) * h,
        ],
        fill=255,
    )

    # Suavizar ligeramente y añadir irregularidad granular orgánica al borde (sin línea dura)
    soft = np.array(mask_img.filter(ImageFilter.GaussianBlur(radius=1.6)), dtype=np.float32) / 255.0
    # Ruido fino determinista en el contorno
    edge_noise = rng.normal(0.0, 0.16, size=(h, w)).astype(np.float32)
    edge_noise_img = Image.fromarray(np.clip((edge_noise + 0.5) * 255, 0, 255).astype(np.uint8), mode="L")
    edge_noise_smooth = (np.array(edge_noise_img.filter(ImageFilter.GaussianBlur(radius=0.8)), dtype=np.float32) / 255.0) - 0.5

    # Perturbar solo en la transición de borde
    is_edge = (soft > 0.05) & (soft < 0.96)
    alpha = np.where(is_edge, np.clip(soft + edge_noise_smooth * 0.55, 0.0, 1.0), soft)
    alpha[alpha < 0.06] = 0.0
    return alpha, bounds


def generate_soil_texture(w: int, h: int, bounds: tuple[float, float, float, float], rng: np.random.Generator) -> np.ndarray:
    """Genera textura RGB cálida de tierra con volumen de domo, oclusión trasera y granulado fino."""
    cx, cy, rx, ry = bounds
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = (xx / max(w, 1) - cx) / max(rx, 1e-4)
    ny = (yy / max(h, 1) - cy) / max(ry, 1e-4)

    # Distancia normalizada al centro iluminado del montículo (ligeramente arriba-izquierda hacia la luz)
    dist_lit = np.sqrt((nx + 0.10) ** 2 + (ny + 0.08) ** 2)
    dome = np.clip(1.0 - dist_lit * 0.78, 0.0, 1.0) ** 1.35

    # Oclusión más oscura pegada a pared trasera (ny < -0.35) y bordes laterales (|nx| > 0.68)
    back_ao = np.clip((ny + 1.05) / 0.85, 0.0, 1.0)
    side_ao = np.clip(1.0 - np.maximum(0.0, np.abs(nx) - 0.62) * 1.45, 0.0, 1.0)
    ao = np.clip(0.55 + 0.45 * (back_ao * 0.65 + side_ao * 0.35), 0.35, 1.0)

    # Mezcla de colores base cálidos
    c_wall = np.array(SOIL_PALETTE["wall_ao"], dtype=np.float32)
    c_dark = np.array(SOIL_PALETTE["base_dark"], dtype=np.float32)
    c_mid  = np.array(SOIL_PALETTE["mid"], dtype=np.float32)
    c_lit  = np.array(SOIL_PALETTE["mound_lit"], dtype=np.float32)

    # Interpolar de base_dark -> mid -> mound_lit según altura del domo
    t1 = np.clip(dome * 1.6, 0.0, 1.0)[..., None]
    t2 = np.clip((dome - 0.45) * 1.8, 0.0, 1.0)[..., None]
    rgb = c_dark * (1.0 - t1) + c_mid * t1
    rgb = rgb * (1.0 - t2) + c_lit * t2

    # Aplicar oclusión de pared interior
    ao3 = ao[..., None]
    rgb = c_wall * (1.0 - ao3) + rgb * ao3

    # Granulado orgánico multi-escala (grumos medianos + grano fino)
    coarse = rng.normal(0.0, 1.0, size=(max(1, h // 3), max(1, w // 3))).astype(np.float32)
    coarse_im = Image.fromarray(np.clip((coarse * 0.25 + 0.5) * 255, 0, 255).astype(np.uint8), mode="L").resize((w, h), Image.BILINEAR)
    coarse_f = (np.array(coarse_im, dtype=np.float32) / 255.0) - 0.5

    fine = rng.normal(0.0, 1.0, size=(h, w)).astype(np.float32)
    fine_im = Image.fromarray(np.clip((fine * 0.22 + 0.5) * 255, 0, 255).astype(np.uint8), mode="L").filter(ImageFilter.GaussianBlur(radius=0.5))
    fine_f = (np.array(fine_im, dtype=np.float32) / 255.0) - 0.5

    grain = coarse_f * 26.0 + fine_f * 34.0
    # Grumos cálidos ligeramente más saturados (no grises)
    rgb[:, :, 0] += grain * 1.08
    rgb[:, :, 1] += grain * 0.88
    rgb[:, :, 2] += grain * 0.68

    # Micro-grumos oscuros y claros discretos (textura de tierra real)
    num_crumbs = max(35, int((rx * w * 2) * (ry * h * 2) / 140))
    c_lo = np.array(SOIL_PALETTE["grain_lo"], dtype=np.float32)
    c_hi = np.array(SOIL_PALETTE["grain_hi"], dtype=np.float32)
    for _ in range(num_crumbs):
        px = int((cx + rng.uniform(-rx * 0.92, rx * 0.92)) * w)
        py = int((cy + rng.uniform(-ry * 0.92, ry * 0.92)) * h)
        rad = rng.integers(1, 3)
        col = c_hi if rng.random() > 0.58 else c_lo
        y0, y1 = max(0, py - rad), min(h, py + rad + 1)
        x0, x1 = max(0, px - rad), min(w, px + rad + 1)
        rgb[y0:y1, x0:x1] = rgb[y0:y1, x0:x1] * 0.45 + col * 0.55

    return np.clip(rgb, 0, 255)


def build_lip_sprite(w: int, h: int, base_alpha: np.ndarray, base_rgb: np.ndarray, spec: dict, bounds: tuple[float, float, float, float], rng: np.random.Generator) -> Image.Image:
    """
    Crea el labio frontal de tierra (media luna delante de la base de la roseta
    y debajo del reborde frontal) + 8–12 partículas claras de arenilla/perlita.
    """
    cx, cy, rx, ry = bounds
    lip_cy = spec["lip_center_y"]
    lip_h = spec["lip_height"]

    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    x_norm = xx / max(w, 1)
    y_norm = yy / max(h, 1)

    # Media luna convexa en el centro: sube ligeramente frente a la base de la roseta
    dx = (x_norm - cx) / max(rx * 0.95, 1e-4)
    arch = np.maximum(0.0, 1.0 - dx * dx)  # 1 en el centro, 0 en extremos
    # Borde superior del labio con ligera irregularidad granular
    col_noise = rng.normal(0.0, 1.0, size=(w,)).astype(np.float32)
    col_noise = np.convolve(col_noise, np.array([0.2, 0.3, 0.3, 0.2], dtype=np.float32), mode="same")
    top_edge = (lip_cy - lip_h * 0.34 * arch)[None, :] if False else (lip_cy - lip_h * 0.36 * arch)
    top_edge = top_edge + (col_noise[None, :] * (lip_h * 0.08))

    # Máscara suave desde top_edge hacia abajo (recortada al interior de base_alpha)
    lip_fade = np.clip((y_norm - top_edge) / max(lip_h * 0.28, 0.008), 0.0, 1.0)
    # Desvanecer suavemente en los extremos horizontales extremos
    horiz_fade = np.clip(1.0 - np.maximum(0.0, np.abs(dx) - 0.78) * 3.0, 0.0, 1.0)
    lip_alpha = base_alpha * lip_fade * horiz_fade

    # Oscurecer sutilmente la cresta superior del labio donde abraza la sombra de las hojas bajas
    crest = np.exp(-(((y_norm - top_edge) / max(lip_h * 0.25, 0.008)) ** 2))
    rgb = base_rgb.copy()
    rgb = rgb * (1.0 - 0.14 * crest[..., None])

    out_arr = np.zeros((h, w, 4), dtype=np.uint8)
    out_arr[:, :, :3] = np.clip(rgb, 0, 255).astype(np.uint8)
    out_arr[:, :, 3] = np.clip(lip_alpha * 255.0, 0, 255).astype(np.uint8)
    lip_img = Image.fromarray(out_arr, mode="RGBA")

    # Añadir 8–12 partículas claras de arenilla/perlita (Parte A3) sobre el labio/frente visible
    draw = ImageDraw.Draw(lip_img)
    num_pebbles = int(rng.integers(8, 13))
    placed = 0
    attempts = 0
    while placed < num_pebbles and attempts < 140:
        attempts += 1
        # Distribuir en la media luna visible del labio y zona frontal expuesta
        px_norm = cx + rng.uniform(-rx * 0.78, rx * 0.78)
        py_norm = lip_cy + rng.uniform(-lip_h * 0.16, lip_h * 0.52)
        px = int(px_norm * w)
        py = int(py_norm * h)
        if not (2 <= px < w - 2 and 2 <= py < h - 2):
            continue
        if lip_alpha[py, px] < 0.45:
            continue
        r_px = float(rng.uniform(1.0, 2.2))
        col_rgb = SOIL_PALETTE["pebble_1"] if (placed % 2 == 0) else SOIL_PALETTE["pebble_2"]
        # Micro-sombra debajo de la piedrecita
        draw.ellipse(
            [px - r_px, py - r_px + 0.8, px + r_px, py + r_px + 1.0],
            fill=(35, 24, 16, 150),
        )
        # Piedrecita / grano claro
        draw.ellipse(
            [px - r_px, py - r_px, px + r_px, py + r_px],
            fill=(*col_rgb, int(rng.integers(195, 238))),
        )
        placed += 1

    return lip_img


def crop_and_save(img: Image.Image, out_path: Path, full_w: int, full_h: int) -> dict:
    bbox = img.getbbox()
    if not bbox:
        bbox = (0, 0, full_w, full_h)
    # 1px padding seguro dentro de límites
    x0 = max(0, bbox[0] - 1)
    y0 = max(0, bbox[1] - 1)
    x1 = min(full_w, bbox[2] + 1)
    y1 = min(full_h, bbox[3] + 1)
    cropped = img.crop((x0, y0, x1, y1))
    # Cuantización RGBA (FASTOCTREE, 96 colores) para mantener textura orgánica nítida con peso total <= 200 KB
    quantized = cropped.quantize(colors=96, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG)
    quantized.save(out_path, format="PNG", optimize=True)
    return {
        "src": f"/images/composicion/tierra/{out_path.name}",
        "x": round(x0 / full_w, 5),
        "y": round(y0 / full_h, 5),
        "w": round((x1 - x0) / full_w, 5),
        "h": round((y1 - y0) / full_h, 5),
        "bytes": out_path.stat().st_size,
    }


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    metadata = {"palette": SOIL_PALETTE, "slots": {}}
    total_bytes = 0

    for spec in SLOT_SPECS:
        pot_path = POT_DIR / spec["pot_file"]
        with Image.open(pot_path) as pot_im:
            w, h = pot_im.size

        rng = np.random.default_rng(spec["seed"])
        base_alpha, bounds = build_base_mask(w, h, spec, rng)
        base_rgb = generate_soil_texture(w, h, bounds, rng)

        base_arr = np.zeros((h, w, 4), dtype=np.uint8)
        base_arr[:, :, :3] = base_rgb.astype(np.uint8)
        base_arr[:, :, 3] = np.clip(base_alpha * 255.0, 0, 255).astype(np.uint8)
        base_img = Image.fromarray(base_arr, mode="RGBA")

        lip_img = build_lip_sprite(w, h, base_alpha, base_rgb, spec, bounds, rng)

        safe_key = spec["key"].replace("__", "-")
        base_meta = crop_and_save(base_img, OUT_DIR / f"{safe_key}-soil-base-v2.png", w, h)
        lip_meta = crop_and_save(lip_img, OUT_DIR / f"{safe_key}-soil-lip-v2.png", w, h)

        total_bytes += base_meta["bytes"] + lip_meta["bytes"]
        metadata["slots"][spec["key"]] = {
            "shape": spec["shape"],
            "seed": spec["seed"],
            "base": base_meta,
            "lip": lip_meta,
        }
        print(
            f"[OK] {spec['key']:32s} | base={base_meta['bytes']/1024:4.1f}KB | lip={lip_meta['bytes']/1024:4.1f}KB"
        )

    JSON_OUT.write_text(json.dumps(metadata, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"\nTotal sprites nuevos: {total_bytes / 1024:.1f} KB (límite <= 200 KB)")


if __name__ == "__main__":
    main()
