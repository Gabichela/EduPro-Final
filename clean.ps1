# Script de Limpieza para Gaby - Ingeniería de Sistemas
Write-Host "--- Iniciando limpieza Aesthetic ---" -ForegroundColor Cyan

# 1. Borrar archivos de respaldo (.bak, .old, .tmp)
# El parámetro -ErrorAction SilentlyContinue evita que salgan mensajes rojos si no encuentra ninguno
Get-ChildItem -Include *.bak, *.old, *.tmp -Recurse -File | Remove-Item -Force -ErrorAction SilentlyContinue

# 2. Borrar copias duplicadas creadas por Windows (ej: Archivo (1).tsx)
Get-ChildItem -Filter "* (*)*" -Recurse -File | Remove-Item -Force -ErrorAction SilentlyContinue

Write-Host "¡Limpieza completada! Tu proyecto está libre de basura. ✨" -ForegroundColor Green