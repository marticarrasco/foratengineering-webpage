import os
import shutil

def organizar_carpetas_por_color():
    # Obtener el directorio donde se encuentra el script
    directorio = os.path.dirname(os.path.abspath(__file__))
    
    # Definir los colores y sus palabras clave
    colores = {
        'black': 'Black',
        'stroke': 'Stroke',
        'color': 'Color'
    }
    
    # Crear carpetas de destino para cada color si no existen
    for color in colores.values():
        carpeta_color = os.path.join(directorio, color)
        os.makedirs(carpeta_color, exist_ok=True)
    
    # Recorrer todos los elementos en el directorio
    for elemento in os.listdir(directorio):
        ruta_elemento = os.path.join(directorio, elemento)
        
        # Verificar si es un directorio (y no el script mismo u otra carpeta de color)
        if os.path.isdir(ruta_elemento) and elemento not in colores.values():
            # Revisar cada color para ver si está en el nombre del directorio
            for clave_color, carpeta_color in colores.items():
                if clave_color.lower() in elemento.lower():
                    # Mover la carpeta al directorio correspondiente al color
                    destino = os.path.join(directorio, carpeta_color, elemento)
                    shutil.move(ruta_elemento, destino)
                    print(f'Movido: {ruta_elemento} -> {destino}')
                    break

if __name__ == "__main__":
    organizar_carpetas_por_color()
