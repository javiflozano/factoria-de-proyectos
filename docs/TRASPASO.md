# Traspaso — Factoría de Proyectos

## Documento de origen

El encargo está en el Drive del docente: **«Web Factoría de Proyectos con
Astro»** (Google Doc, `1DCKJAKo9bKYkhjbR3uU2Q70KvtaX1Y_tDWlmIBUUVWI`, carpeta
«Web con Astro»). De ahí salen el mapa de páginas, los colores, el contenido
mínimo y los proyectos.

## Qué es

Web pública de difusión de los proyectos de la FP de Informática del **IES San
Alberto Magno** (Sabiñánigo): Grado Medio de Sistemas Microinformáticos y Redes
(SMR) y Grado Superior de Desarrollo de Aplicaciones Multiplataforma (DAM).

- Marca: **FP2 Factoría de Proyectos**. Logo extraído del documento original.
- Colores: **gris industrial `#303030`** y **naranja `#e2571e`**.
- Contacto: `factoriadeproyectos@iessanalberto.com` · 974 480 179 · Paseo La
  Corona, 2 · 22600 Sabiñánigo (Huesca).

## Estado (4/12/2026)

**Publicado en GitHub Pages y actualizado con los proyectos y el equipo de este
curso.**

| Pieza | Estado |
|---|---|
| Repositorio | <https://github.com/javiflozano/factoria-de-proyectos> (público) |
| Ramas | `main` (código) y `gh-pages` (sitio compilado) |
| Proyecto Astro | 7.4.12, TypeScript strict, salida estática |
| Colección de contenido | `proyectos` con esquema Zod (incluye `icono` y `descarga`) |
| Páginas | 5 páginas / 13 rutas |
| Fichas | 9: 6 destacadas + 3 en desarrollo |
| Imágenes | Portadas y galerías optimizadas; sin personas identificables |
| Vídeos | 8 vídeos de YouTube incrustados bajo demanda |
| Equipo | 7 fichas con **datos reales** (módulos, cargos y tutorías) |
| Descargas | APK de Game11F 1.2 en `public/descargas/` |
| Publicación | rama `gh-pages`, comprobada en vivo |

### Actualización del 4/12/2026

- **English Verbs**: enlace a la versión web publicada en Google Sites y texto
  sobre la app para pizarras interactivas y su posible paso a producción.
- **Adivina quién… (Game11F)**: ficha nueva con portada, explicación del juego y
  descarga de la APK para Android (versión de pruebas 1.2).
- **Iglesias del Serrablo**: ficha actualizada con portada y galería de las
  iglesias de Gavín, Busa y Oliván, tomadas de la carpeta de Drive del docente.
- **Profesorado**: sustituidos los datos de ejemplo por los módulos, cargos y
  tutorías reales de las siete personas del departamento.
- **Diseño**: iconos de proyecto, logotipo sin fondo, cabecera vectorial,
  animaciones de aparición, cinta horizontal, carrusel de proyectos, contadores
  y barra de progreso.

## Datos confirmados por el docente (18/11/2026)

- **Escape Room Wall Street**: la edición ganada fue la de **diciembre de 2023**,
  curso **2023-2024**. Ya está en la ficha.
- **Hackatón de Valentia**: fue **The Wave** (Huesca). Ya está en la ficha.
- **Vídeos**: los ocho enlaces facilitados, clasificados por proyecto:
  - Canfranero: `SM_Nii7-DmQ`, `VjHEy6BqKJI`, `JmuesiYYpxo`, `99GRPc82k70`.
  - eTIC@: `v6ycGpu44Go`, `fbuZEYsClkM`, `3hmY0XwYgKo`.
  - SMR: `ROF5yxHNzWw`, en «Quiénes somos».
- **Alojamiento**: GitHub Pages.

## Cómo se publica

`npm run publicar` compila con `base=/factoria-de-proyectos`, recrea la rama
`gh-pages` en un worktree temporal y la sube. GitHub Pages sirve esa rama; tarda
alrededor de un minuto en refrescar.

El workflow de GitHub Actions está escrito y probado, pero **el token guardado en
el equipo no tiene permiso `workflow`**, y GitHub rechaza cualquier push que cree
o modifique `.github/workflows/`. Por eso vive en
`docs/despliegue/deploy.yml.ejemplo`, con las instrucciones para activarlo.

Los enlaces e imágenes internas pasan por `ruta()` (`src/lib/rutas.ts`), que
aplica el `base`; por eso el sitio funciona igual en la raíz que en una
subcarpeta.

## Decisiones pendientes

1. **Datos del profesorado**: resuelto el 4/12/2026 con nombres, cargos, ciclos y
   módulos reales. Pendiente decidir si se añaden fotografías (con permiso).
2. **Fotografías del equipo**: no hay ninguna. Si se añaden, hacen falta permisos.
3. **Dominio propio**: si se quiere, se configura con `ASTRO_SITE` y `ASTRO_BASE`
   y un `CNAME`; hoy no existe.
4. **Revisión de textos** por el docente: están ampliados con fuentes públicas,
   pero conviene que los valide quien conoce los proyectos.
6. **Consentimiento de imágenes** del alumnado, si se quieren añadir fotos con
   personas (las de la tertulia, el hogar y los premios están descartadas).

## Fuentes consultadas

- Canfranero: [web original en el archivo de Internet](http://web.archive.org/web/20230610013004/https://www.canfranero.com/).
- App VioGen: [Cadena SER](https://cadenaser.com/aragon/2025/06/18/el-ministerio-de-igualdad-puede-implantar-una-aplicacion-del-ies-san-alberto-magno-de-sabinanigo-radio-jaca-ser-pirineos/)
  y [Premio Menina 2025](https://elpirineoaragones.com/2025/11/28/premio-menina-2025-en-aragon-al-ies-san-alberto-magno-de-sabinanigo/).
- eTIC@: [Heraldo](https://www.heraldo.es/noticias/aragon/huesca/2022/05/16/proyecto-ies-san-alberto-magno-sabinanigo-buen-uso-tic-premiado-nivel-nacional-1574842.html)
  y [IV Congreso de Innovación Educativa](https://congresoinnovacion.aragoneducacion.com/wp-content/uploads/2022/09/COMUNICACION-eTIC@-para-un-buen-uso-de-las-TIC.pdf).
- Escape Room Wall Street: [CaixaBank Dualiza](https://www.caixabankdualiza.es/escape-room-wall-street-ii/).
- Valentia: [Ministerio de Inclusión](https://www.inclusion.gob.es/w/el-ministerio-de-inclusion-respalda-a-fundacion-valentia-para-promover-la-inclusion-sociolaboral-de-jovenes-con-trastornos-del-espectro-autista).
- Iglesias del Serrablo: [Amigos de Serrablo](https://www.serrablo.org/).

## Reglas que se han respetado

- Publicación en GitHub Pages (rama `gh-pages`); sin dominio propio ni DNS.
- Cero nombres de alumnado en la web.
- El material de origen no se ha modificado.
- Contenido en Markdown con Zod; los componentes no llevan texto de proyecto.
