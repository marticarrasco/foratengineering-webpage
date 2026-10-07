import os

def contar_archivos_en_carpeta(carpeta):
    """Devuelve el número total de archivos en una carpeta y sus subcarpetas."""
    contador_archivos = 0
    for _, _, archivos in os.walk(carpeta):
        contador_archivos += len(archivos)
    return contador_archivos

def mostrar_arbol_directorios(directorio, nivel=0):
    """Muestra la estructura de carpetas como un árbol y cuenta los archivos en cada carpeta."""
    # Obtener lista de directorios en el directorio actual
    carpetas = [f for f in os.listdir(directorio) if os.path.isdir(os.path.join(directorio, f))]

    # Ordenar las carpetas para una visualización consistente
    carpetas.sort()

    # Recorrer cada carpeta
    for carpeta in carpetas:
        ruta_carpeta = os.path.join(directorio, carpeta)
        # Contar archivos en la carpeta actual
        num_archivos = contar_archivos_en_carpeta(ruta_carpeta)
        # Imprimir la estructura en forma de árbol
        print('│   ' * nivel + '├── ' + f'{carpeta} ({num_archivos} archivos)')
        # Llamada recursiva para subcarpetas
        mostrar_arbol_directorios(ruta_carpeta, nivel + 1)

if __name__ == "__main__":
    # Directorio base para mostrar el árbol, el mismo donde se encuentra el script
    directorio_base = os.path.dirname(os.path.abspath(__file__))
    print(f"Directorio base: {directorio_base}")
    mostrar_arbol_directorios(directorio_base)
