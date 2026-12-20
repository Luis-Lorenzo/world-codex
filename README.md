# World Codex

Enciclopedia visual interactiva de lore de fantasía medieval RPG para organizar y consultar el universo de tu campaña de rol.

## Tecnologías

- **React** + **Vite** + **JavaScript** + **CSS**
- **React Router** (`HashRouter` para compatibilidad directa con GitHub Pages)
- **Lucide React** para iconografía minimalista

## Estructura del proyecto

```text
world-codex/
├── .github/workflows/deploy.yml   # Despliegue automático en GitHub Pages
├── public/banners/                # Imágenes panorámicas de cada categoría
├── src/
│   ├── components/                # Banners, cabecera, breadcrumbs, secciones, buscador
│   ├── data/
│   │   ├── categories.js          # Definición de las 9 categorías principales
│   │   ├── entries/               # Archivos independientes con las plantillas de lore
│   │   └── index.js               # Funciones de consulta y búsqueda
│   ├── pages/                     # Portada, categoría, ficha individual y buscador
│   └── styles/                    # Variables de paleta, estilos globales y componentes
├── index.html
└── vite.config.js
```

## Cómo añadir o editar lore

No necesitas tocar ningún componente visual:

1. Abre el archivo correspondiente en `src/data/entries/` (por ejemplo `razas.js`).
2. Sustituye `content: null` por un texto (`"..."`) o una lista (`["Elemento 1", "Elemento 2"]`).
3. Cambia `status` a `'wip'` (`En progreso`) o `'complete'` (`Completo`).
4. Para interconectar páginas, añade referencias en `related`, por ejemplo:
   ```js
   related: ['geografia-y-territorios/mi-reino', 'personajes/mi-personaje']
   ```

## Comandos locales

```bash
npm install
npm run dev      # Servidor de desarrollo
npm run build    # Compilación de producción en ./dist
npm run preview  # Vista previa local de la build
```

## Publicación en GitHub Pages

1. Crea un repositorio en tu cuenta de GitHub (por ejemplo `world-codex`).
2. Sube el proyecto a la rama `main`:
   ```bash
   git add .
   git commit -m "feat: initial World Codex structure"
   git remote add origin https://github.com/Luisloxc/world-codex.git
   git push -u origin main
   ```
3. En GitHub, ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` compilará y publicará automáticamente el sitio.
