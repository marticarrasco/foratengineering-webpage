import os
import shutil
from collections import defaultdict

def organizar_archivos_por_nombre():
    # Obtener el directorio donde se encuentra el script
    directorio = os.path.dirname(os.path.abspath(__file__))
    
    # Crear un diccionario para almacenar archivos por nombre base
    archivos_por_nombre = defaultdict(list)
    
    # Recorrer todos los archivos en el directorio
    for archivo in os.listdir(directorio):
        # Verificar si es un archivo (y no un directorio)
        ruta_archivo = os.path.join(directorio, archivo)
        if os.path.isfile(ruta_archivo):
            # Excluir archivos .py
            if archivo.endswith('.py'):
                continue
            
            # Obtener el nombre base del archivo (sin extensión)
            nombre_base, _ = os.path.splitext(archivo)
            # Agregar el archivo a la lista correspondiente en el diccionario
            archivos_por_nombre[nombre_base].append(ruta_archivo)
    
    # Crear carpetas y mover archivos
    for nombre_base, archivos in archivos_por_nombre.items():
        # Crear la carpeta con el nombre base
        carpeta_destino = os.path.join(directorio, nombre_base)
        os.makedirs(carpeta_destino, exist_ok=True)
        
        # Mover cada archivo a la carpeta correspondiente
        for archivo in archivos:
            shutil.move(archivo, carpeta_destino)
            print(f'Movido: {archivo} -> {carpeta_destino}')

if __name__ == "__main__":
    organizar_archivos_por_nombre()
