#!/usr/bin/env python3
"""
Servidor del visor 3D.

Uso (desde la raiz del repositorio):
    python3 visor3d/servidor.py          # puerto 8000
    python3 visor3d/servidor.py 9000     # otro puerto

Luego abre http://localhost:8000 en el navegador.

- /api/lista  -> JSON con los modelos 3D del repositorio y las animaciones
                 encontradas dentro de cualquier carpeta llamada "animaciones".
- Todo lo demas se sirve como archivo estatico desde la raiz del repositorio.
"""
import json
import os
import sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from urllib.parse import urlparse

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
NOMBRE_VISOR = os.path.basename(AQUI)

CARPETA_ANIMACIONES = "animaciones"
EXT_MODELOS = {".glb", ".gltf", ".fbx", ".obj"}
EXT_ANIMACIONES = {".glb", ".gltf", ".fbx"}
IGNORAR = {"node_modules", "__pycache__", NOMBRE_VISOR}


def escanear():
    modelos, animaciones = [], []
    for dirpath, dirnames, filenames in os.walk(RAIZ):
        dirnames[:] = sorted(
            d for d in dirnames if d not in IGNORAR and not d.startswith(".")
        )
        rel_dir = os.path.relpath(dirpath, RAIZ)
        partes = [] if rel_dir == "." else rel_dir.split(os.sep)
        en_animaciones = any(p.lower() == CARPETA_ANIMACIONES for p in partes)
        for f in sorted(filenames):
            ext = os.path.splitext(f)[1].lower()
            rel = "/".join(partes + [f])
            if en_animaciones:
                if ext in EXT_ANIMACIONES:
                    animaciones.append(rel)
            elif ext in EXT_MODELOS:
                modelos.append(rel)
    return modelos, animaciones


class Manejador(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".glb": "model/gltf-binary",
        ".gltf": "model/gltf+json",
        ".fbx": "application/octet-stream",
        ".obj": "text/plain",
        ".js": "text/javascript",
    }

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def do_GET(self):
        ruta = urlparse(self.path).path
        if ruta in ("", "/"):
            self.send_response(302)
            self.send_header("Location", f"/{NOMBRE_VISOR}/")
            self.end_headers()
            return
        if ruta == "/api/lista":
            modelos, animaciones = escanear()
            cuerpo = json.dumps(
                {"modelos": modelos, "animaciones": animaciones}, ensure_ascii=False
            ).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(cuerpo)))
            self.end_headers()
            self.wfile.write(cuerpo)
            return
        super().do_GET()


def main():
    puerto = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    servidor = ThreadingHTTPServer(
        ("127.0.0.1", puerto), partial(Manejador, directory=RAIZ)
    )
    print(f"Visor 3D en http://localhost:{puerto}  (Ctrl+C para salir)")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
