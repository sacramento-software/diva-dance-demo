# Diva Dance — Demo

Demo front-end de una academia de danza, sin backend. Tiene la home pública y tres paneles por rol
(clienta, profesora y admin). Todo el estado vive en el navegador (zustand + `localStorage`); el botón
de reinicio devuelve la demo al estado inicial.

Stack: Vite 7 · React 19 · TypeScript · react-router (HashRouter) · CSS Modules · zustand (`persist`) · Vitest.

## Cómo correrlo

Requiere Node 22.

```bash
npm ci            # instala dependencias
npm run dev       # servidor de desarrollo
npm run typecheck # tsc -b --noEmit
npm test          # vitest run
npm run build     # tsc -b && vite build -> dist/
npm run preview   # sirve dist/ localmente
```

La demo parte siempre del lunes 14/12 a las 17:30 (`DEMO_NOW` en `src/config.ts`).

## Despliegue

El build es estático (`dist/`) y usa `HashRouter`, así que no necesita reglas de reescritura en el
servidor. La única diferencia entre destinos es la ruta base, que se define con la variable
`VITE_BASE` (leída en `vite.config.ts`; por defecto `/`). Las imágenes de `public/assets` se resuelven
con `asset()` (`src/config.ts`), que respeta esa base.

- **GitHub Pages**: el workflow `.github/workflows/deploy.yml` corre en cada push a `main` (y a mano con
  `workflow_dispatch`). Ejecuta `npm ci`, `typecheck`, `test` y `build` con
  `VITE_BASE=/<nombre-del-repo>/`, y publica `dist/` con las actions oficiales de Pages. Hay que activar
  Pages en el repositorio con la fuente "GitHub Actions".
- **Vercel** (o dominio propio / local): importar el repo; Vercel detecta Vite (build `npm run build`,
  salida `dist`). No se define `VITE_BASE`, así que la base es `/`.

## Estructura de `src`

| Carpeta | Contenido |
| --- | --- |
| `pages/` | Una carpeta por pantalla/rol: `Home`, `Cliente`, `Profesora`, `Admin`, más `Login`. Cada una con su CSS Module. |
| `components/` | `layout/` (`PanelShell`, `RequireRole`) y `ui/` (Button, Modal, Tabs, Badge, Toast, ResetDemoButton). |
| `store/` | Stores de zustand. `app.ts` es el estado compartido y la sesión; `cliente.ts`, `profesora.ts` y `admin.ts` son el estado de cada rol; `reset.ts` expone `resetAll()`. |
| `domain/` | Reglas de negocio puras (sin React ni stores) y sus tests: cupos, cancelación, padrón de inscripciones y listas de espera, conflictos de horarios, precios, promos, avisos, clientes. |
| `data/` | Datos semilla de la demo (clases, planes, salas, ritmos, perfiles). |
| `types/` | Tipos compartidos. |
| `styles/` | `tokens.css` (variables de diseño) y `global.css`. |
| `config.ts` | Fecha de la demo, claves de `localStorage`, límite de cancelación y helper `asset()`. |

## `reference/`

Prototipos HTML originales de diseño (`index.html`, `login.html`, `cliente.html`, `profesora.html`,
`admin.html`) y su `support.js`. Son solo de consulta, no forman parte del build; se abren directamente
en el navegador y toman las imágenes de `../public/assets`.

## Reglas del proyecto

- El estado compartido entre roles va en `store/app.ts`; cada store por rol guarda solo lo suyo.
- Todo el estado se reinicia con `resetAll()` (`store/reset.ts`). Un store nuevo debe sumarse ahí y
  exponer su clave de `localStorage`.
- Las reglas de negocio son funciones puras en `src/domain`, con tests; los componentes y stores las llaman.
- Los textos de la interfaz van en español neutro con tuteo ("Elige", "Ingresa"), no con voseo.
- Sin backend ni llamadas de red: los datos son semillas locales.
- No se edita en `main`, `develop` ni `staging`: todo cambio va en una rama `feature/*` y entra por PR.
