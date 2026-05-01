#!/bin/bash
# Script para copiar las imágenes generadas y subidas a la carpeta de la web

echo "Copiando imágenes para la web de Fabio..."
mkdir -p assets/img

# Rutas originales de las imágenes en el directorio oculto
BRAIN_DIR="/home/wlaz/.gemini/antigravity/brain/5af9cd40-e634-47e6-b9c4-02c11373d035"

# Copiando las imágenes generadas por IA
cp "$BRAIN_DIR/minecraft_background_1777604250115.png" assets/img/minecraft_bg.png
cp "$BRAIN_DIR/messi_soccer_1777604262187.png" assets/img/messi.png
cp "$BRAIN_DIR/birthday_cake_1777604275975.png" assets/img/cake.png
cp "$BRAIN_DIR/boy_avatar_1777604290757.png" assets/img/fabio_avatar.png

# Copiando las 4 fotos que subiste de Fabio
cp "$BRAIN_DIR/media__1777603695386.jpg" assets/img/photo1.jpg
cp "$BRAIN_DIR/media__1777604062716.jpg" assets/img/photo2.jpg
cp "$BRAIN_DIR/media__1777604087536.png" assets/img/photo3.png
cp "$BRAIN_DIR/media__1777604123510.png" assets/img/photo4.png

echo "¡Todas las imágenes se copiaron exitosamente! Ya puedes recargar el index.html en tu navegador."
