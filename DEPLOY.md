# 🚀 Guía de Despliegue en Vercel

Para subir tu aplicación a internet de forma gratuita, la mejor opción es **Vercel**, ya que está optimizado para aplicaciones como esta (React + Vite).

## Opción Recomendada: Vercel + GitHub

### 1. Preparar el proyecto
Primero, asegúrate de que tu proyecto se construye correctamente en tu PC:
```bash
npm run build
```
Si no hay errores, verás una carpeta `dist` creada. ¡Todo listo!

### 2. Subir código a GitHub
Es necesario tener el código en un repositorio para que Vercel pueda acceder a él.
1. Crea un repositorio en [GitHub.com](https://github.com/new).
2. Sube tu código (si no sabes usar git en terminal, puedes usar GitHub Desktop o simplemente arrastrar los archivos **excepto node_modules y .env.local**).

### 3. Conectar con Vercel
1. Ve a [vercel.com](https://vercel.com) y regístrate (puedes usar tu cuenta de GitHub).
2. Haz clic en **"Add New..."** > **"Project"**.
3. Selecciona tu repositorio de GitHub.

### 4. Configuración del Proyecto (IMPORTANTE)
Vercel detectará que es un proyecto Vite automáticamente.
- **Framework Preset**: Vite (se selecciona solo)
- **Root Directory**: `./` (déjalo como está)

⚠️ **Variables de Entorno (Environment Variables):**
Antes de darle a "Deploy", despliega la sección **"Environment Variables"** y añade las siguientes claves (copiándolas de tu archivo `.env.local`):

| Key | Value |
|-----|-------|
| `GEMINI_API_KEY` | `AIzaSy...` (Tu clave de Gemini) |
| `SUPABASE_URL` | `https://...` (Tu URL de Supabase) |
| `SUPABASE_ANON_KEY` | `eyJ...` (Tu clave pública de Supabase) |

### 5. Desplegar
Haz clic en **"Deploy"**. Vercel construirá tu aplicación y te dará una URL (ej: `llamacamareros.vercel.app`) en menos de un minuto.

---

## Opción Alternativa: Arrastrar y Soltar (Sin GitHub)

Si no quieres usar GitHub, puedes usar la CLI de Vercel desde tu terminal:

1. Instala la herramienta de Vercel globalmente:
   ```bash
   npm i -g vercel
   ```

2. Ejecuta el comando de despliegue dentro de tu carpeta:
   ```bash
   vercel
   ```

3. Sigue las instrucciones en pantalla:
   - "Set up and deploy?" → **y** (yes)
   - "Which scope?" → (Selecciona tu usuario)
   - "Link to existing project?" → **n** (no)
   - "Project name?" → **llamacamareros**
   - "Directory?" → **./** (Enter)

4. **Configurar Variables**:
   Ve al panel de control de Vercel en la web para añadir las variables de entorno (paso 4 de la opción anterior) y luego vuelve a la terminal y ejecuta:
   ```bash
   vercel --prod
   ```
