# 🏁 Guía Definitiva de Subida (Paso a Paso)

Sigue estos pasos EXACTAMENTE para que funcione a la primera.

## 1. Crear Nuevo Repositorio en GitHub
1. Entra en [github.com/new](https://github.com/new).
2. Nombre del repositorio: `llamacamareros-v2` (o el que quieras, pero nuevo).
3. Baja y dale al botón verde **"Create repository"**.

## 2. Subir los Archivos (LA PARTE CLAVE ⚠️)
1. En la pantalla que sale después de crear el repositorio, haz clic en el enlace pequeño: **"uploading an existing file"**.
2. **NO arrastres la carpeta "llamacamareros" cerrada.**
3. En tu ordenador, abre la carpeta `llamacamareros` (entra dentro de ella).
4. Selecciona **TODO EL CONTENIDO** (selecciona todos los archivos: `package.json`, `index.html`, etc.).
5. **DES-SELECCIONA** (quita de la selección) estos dos:
    - ❌ `node_modules` (carpeta muy grande)
    - ❌ `.env.local` (archivo de claves secretas)
6. Arrastra todos esos archivos seleccionados al navegador.
7. Espera a que carguen todos.
8. Baja al final de la página y pulsa el botón verde **"Commit changes"**.

## 3. Desplegar en Vercel
1. Ve a [vercel.com/new](https://vercel.com/new).
2. Verás tu nuevo repositorio `llamacamareros-v2`. Dale a **Import**.
3. **Environment Variables** (Añade las 3 variables):
    - `GEMINI_API_KEY`: (Copia de tu .env.local)
    - `SUPABASE_URL`: `https://xgfgdygxsjvwvcghzwmw.supabase.co`
    - `SUPABASE_ANON_KEY`: (Copia de tu .env.local)
4. Dale a **Deploy**.

¡Y listo! En 1 minuto tendrás tu web funcionando.
