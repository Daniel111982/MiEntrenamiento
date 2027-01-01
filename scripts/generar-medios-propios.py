#!/usr/bin/env python3
"""Genera pack medios propios DanTal: inicio/fin WebP 256 q72 y movimiento
fundido WebP animado 320 q70 method 4 (10x mas rapido que 6, +6% peso medido), desde ~/workspace/dantal-ejercicios/medios.
Tanda 2 animacion (2.129 provisional): la ficha ya NO sirve el -mov.webp
(era un ciclo de 1,32 s; Daniel: «muy rapido y la maquina se descompone»):
anima el fundido inicio/fin en CSS a 3,8 s con pausa en los extremos y
corte seco en los 7 sin escena compartida. El -mov.webp se sigue
generando solo como respaldo, ya con pausa en los extremos (ciclo de
7,6 s) por si algun dia vuelve a servirse: nunca a 110 ms por fotograma.
Uso: python3 scripts/generar-medios-propios.py [--limite N] [--procesos 4]
Salida: assets/medios-dantal/<id>-inicio.webp, -fin.webp, -mov.webp (~73 MB/883).
No precargar en SW: carga perezosa + caché runtime."""
import argparse, math
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image

ORIGEN = Path.home() / "workspace/dantal-ejercicios/medios"
SALIDA = Path(__file__).resolve().parent.parent / "assets/medios-dantal"

def rgb(img):
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        fondo = Image.new("RGB", img.size, (255, 255, 255))
        fondo.paste(img, mask=img.split()[3]); return fondo
    return img.convert("RGB")

def ancho(img, w):
    return img if img.width == w else img.resize((w, max(1, round(img.height * w / img.width))), Image.LANCZOS)

def uno(carpeta):
    carpeta = Path(carpeta); id_ = carpeta.name
    ini = rgb(Image.open(carpeta / "inicio.png")); fin = rgb(Image.open(carpeta / "fin.png"))
    ancho(ini, 256).save(SALIDA / f"{id_}-inicio.webp", quality=72, method=4)
    ancho(fin, 256).save(SALIDA / f"{id_}-fin.webp", quality=72, method=4)
    a, b = ancho(ini, 320), ancho(fin, 320)
    if a.size != b.size: b = b.resize(a.size, Image.LANCZOS)
    frames = []
    for i in range(12):
        alfa = (1 - math.cos(2 * math.pi * i / 12)) / 2
        frames.append(Image.blend(a, b, alfa))
    # Pausa en los extremos (fotogramas 0 y 6: alfa 0 y 1) y transicion
    # repartida: ciclo total 7,6 s, como el fundido CSS de la ficha.
    duraciones = [2660] + [228] * 5 + [2660] + [228] * 5  # suma 7600 ms
    frames[0].save(SALIDA / f"{id_}-mov.webp", save_all=True, append_images=frames[1:],
                   duration=duraciones, loop=0, quality=70, method=4)
    return id_

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--limite", type=int, default=0)
    ap.add_argument("--procesos", type=int, default=4); args = ap.parse_args()
    SALIDA.mkdir(parents=True, exist_ok=True)
    carpetas = sorted({p.parent for p in ORIGEN.rglob("movimiento.gif")})
    if args.limite: carpetas = carpetas[:args.limite]
    with ProcessPoolExecutor(max_workers=args.procesos) as ex:
        hechos = list(ex.map(uno, [str(c) for c in carpetas]))
    total = sum(p.stat().st_size for p in SALIDA.glob("*.webp"))
    print(f"{len(hechos)} ejercicios, {total/1048576:.1f} MiB en {SALIDA}")
