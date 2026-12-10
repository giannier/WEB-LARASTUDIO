# LARA Studio & Branding — Plan de acción y arquitectura web

> Estado: propuesta v1 · 2026-12-10 · Pendiente de aprobación

---

## 1. Diagnóstico de marca (a partir del logo)

| Rasgo del logo | Lectura | Cómo lo usamos en la web |
|---|---|---|
| Monocromo puro (negro / blanco) | Sobriedad, autoridad, lujo silencioso | Paleta 100% acromática. El color lo aportan los proyectos, nunca la UI |
| Wordmark geométrico, ancho y con **cortes diagonales** (A sin travesaño completo, pierna de la R) | Precisión, ingeniería, modernidad | **La diagonal del logo es el motivo gráfico**: máscaras, transiciones y reveals se cortan con ese mismo ángulo |
| Filetes horizontales que flanquean "STUDIO & BRANDING" | Orden, sistema, editorial | Filetes finos (1px) como estructura de la grilla, índices y separadores |
| Subtítulo con tracking muy abierto | Elegancia, calma | Etiquetas y metadatos en mayúsculas con tracking amplio |
| ® | Marca establecida | Micro-detalle recurrente (superíndices, contador de casos) |

**Conclusión:** la web no necesita "inventar" una estética: el sistema sale del propio logo. Eso es lo que la separa de una plantilla genérica.

---

## 2. Investigación de referentes

| Estudio | Qué hace bien | Qué tomamos |
|---|---|---|
| **Pentagram** | Home con hero a pantalla completa que rota entre casos insignia; índice de trabajo con vista lista ordenable | Hero de casos + vista **Grid / Lista** en el índice |
| **Koto** (Londres, +100 personas, 5 sedes) | Se presenta como estudio global: sedes, escala, sistemas de identidad para marcas digitales | Señales de escala: sedes/horario local, equipo, capacidades claras |
| **COLLINS** | Narrativa fuerte, el caso de estudio como historia, no como galería | Plantilla de caso: Reto → Idea → Sistema → Resultado |
| **Mucho** | Multidisciplinar (identidad, packaging, editorial, espacio), portfolio sobrio | Filtros por disciplina; la obra manda, la UI desaparece |
| **DesignStudio** (hoy Further Group) | Casos de gran marca (Airbnb), lenguaje corporativo-creativo | Tono de "partner estratégico", métricas de impacto en cada caso |
| Ganadores Awwwards (categoría agencias, 2026) | Tipografía cinética en el hero, micro-interacciones, transiciones entre páginas | Tipografía cinética **solo en hero**, nunca en el cuerpo |

Patrón común de los estudios grandes: **la obra es la protagonista, la interfaz es casi invisible, y la escala se comunica con datos reales** (sedes, clientes, años), no con adjetivos.

Fuentes: [Pentagram](https://www.pentagram.com/about) · [Creative Bloq — rediseños de portfolios de agencias](https://www.creativebloq.com/features/6-inspiring-redesigns-of-design-agency-portfolios) · [Creative Bloq — Koto](https://www.creativebloq.com/features/how-to-build-a-global-reputation-overnight) · [The Brand Identity — cómo se brandean Koto y otros](https://the-brandidentity.com/insight/how-do-you-actually-brand-your-own-studio-we-asked-koto-studio-kiln-and-vanderbrand) · [Awwwards — design agencies](https://www.awwwards.com/inspiration_search/design-agencies/) · [Colorlib — branding agency websites](https://colorlib.com/wp/branding-agency-website-examples/) · [Dribbble — most impactful agencies 2026](https://dribbble.com/stories/2026/06/26/most-impactful-agencies-2026)

---

## 3. Dirección visual: "Editorial Monocromo de Precisión"

### 3.1 Color (tokens)

| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#0A0A0A` | Fondo modo oscuro / texto principal |
| `--paper` | `#F3F1EC` | Fondo claro (blanco cálido tipo papel, no `#FFF` plano) |
| `--graphite` | `#1C1C1C` | Superficies sobre negro |
| `--stone` | `#8A8780` | Texto secundario (verificar contraste ≥ 4.5:1 según fondo) |
| `--line` | `rgba(10,10,10,.12)` / `rgba(243,241,236,.14)` | Filetes |

Sin color de acento. La alternancia de secciones **negro ↔ papel** crea el ritmo.

### 3.2 Tipografía

| Rol | Fuente | Motivo |
|---|---|---|
| Display | **Archivo** variable (eje de ancho `wdth` 62–125) | Su versión expandida dialoga con el wordmark ancho del logo; el eje de ancho permite animar la tipografía |
| Texto | **Inter Tight** | Neutral, legible, compacta |
| Etiquetas / índices | **Geist Mono** | Índices `01 / 04`, metadatos, contador de casos |

Todas auto-alojadas (`woff2`, `font-display: swap`, subset latino).

### 3.3 Grilla y sistema

- 12 columnas, márgenes 24 / 40 / 64 px, filetes de 1px como estructura visible.
- Escala tipográfica fluida con `clamp()`; display hasta ~18vw en el hero.
- Ángulo de marca: la diagonal de las A del logo (medir sobre el SVG, aprox. 52°) → variable `--brand-angle`.

### 3.4 Anti-patrones (lo que hace que una web "parezca hecha con IA")

- ❌ Gradientes violeta/azul, aurora, glassmorphism, blobs 3D genéricos.
- ❌ Hero centrado con titular + 2 botones + mockup.
- ❌ Tarjetas de 3 columnas con iconito + título + párrafo.
- ❌ Fotos de stock, emojis, ilustraciones genéricas, lorem ipsum.
- ❌ Contadores con números inventados.
- ❌ Animar todo: si todo se mueve, nada importa.

---

## 4. Principios de motion (enfoque Emil Kowalski + estudio premium)

1. **Curvas propias, nunca `ease` por defecto**: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
2. **Duraciones cortas en UI** (150–300 ms). Solo transiciones de página y reveals de hero pueden llegar a 600–900 ms.
3. **Nunca escalar desde 0**: entrar desde `scale(0.96)` + opacidad. `transform-origin` desde el elemento que dispara.
4. **Solo `transform`, `opacity`, `clip-path`**. Nada de animar `width/height/top`.
5. **Interrumpibles**: transiciones (no keyframes) para estados de hover/abrir/cerrar.
6. **Hover solo donde hay hover**: `@media (hover: hover) and (pointer: fine)`; en táctil no hay cursor custom.
7. **Feedback de presión**: botones `scale(0.97)` al `:active`.
8. **Acciones frecuentes = sin animación**; momentos únicos (primer ingreso, hero, cierre de caso) = coreografía.
9. **`prefers-reduced-motion`**: todo degrada a fades simples; nada de pin/scrub.

### Momentos firma (máximo 5, el resto es silencioso)

| # | Momento | Técnica |
|---|---|---|
| 1 | **Preloader** (solo primera visita en la sesión, < 1.6 s): el wordmark se dibuja por sus cortes diagonales + contador `000→100` en mono | SVG stroke + GSAP |
| 2 | **Hero**: "LARA" gigante que al hacer scroll se encoge y viaja hasta el logo del menú (elemento compartido) | GSAP ScrollTrigger + Flip |
| 3 | **Transición entre páginas**: cortina negra que barre en el ángulo de marca | Astro View Transitions + `clip-path` |
| 4 | **Trabajo seleccionado**: casos apilados sticky; el cursor se transforma en "Ver caso →" | Motion (React) + CSS sticky |
| 5 | **CTA final "Hablemos"**: tipografía gigante magnética que reacciona al cursor | Motion `useSpring` |

---

## 5. Arquitectura de información (sitemap)

```
/                       Home
/trabajo                Índice de proyectos (Grid ↔ Lista, filtro por disciplina)
/trabajo/[slug]         Caso de estudio
/servicios              Capacidades (Estrategia · Identidad · Digital · Contenido & Motion)
/estudio                Nosotros: manifiesto, equipo, proceso, cultura, sedes
/contacto               Brief guiado + datos directos
/privacidad             Legal
/404                    Página de error de marca
```

Bilingüe ES/EN opcional (`/en/...`) — decidir antes de empezar, cambia la estructura de contenido.

### 5.1 Home — secciones

| # | Sección | Contenido | Interacción |
|---|---|---|---|
| 0 | Preloader | Wordmark + contador | Momento firma 1 |
| 1 | Hero | "LARA" monumental + frase de posicionamiento + showreel en máscara diagonal | Momento firma 2 |
| 2 | Manifiesto | 2–3 líneas grandes sobre qué hace Lara y para quién | Revelado palabra a palabra con scroll |
| 3 | Trabajo seleccionado | 4–6 casos insignia, a pantalla casi completa | Momento firma 4 |
| 4 | Capacidades | Lista indexada `01–04`, cada una despliega sub-servicios | Acordeón + imagen flotante en hover (desktop) |
| 5 | Prueba de escala | Años, marcas, países, sectores (**solo datos reales**) | Contadores al entrar en viewport |
| 6 | Clientes | Muro de logos monocromo | Marquee lento, pausable |
| 7 | Proceso | Descubrir → Definir → Diseñar → Desplegar | Scroll horizontal fijado (desktop) / vertical (móvil) |
| 8 | Testimonios / reconocimientos | Citas de clientes, premios | Crossfade |
| 9 | CTA + footer | "Hablemos" gigante, email, redes, hora local de la sede | Momento firma 5 |

### 5.2 Plantilla de caso de estudio

Hero del proyecto (imagen/video full-bleed) → ficha (cliente, año, sector, disciplinas) → Reto → Idea → Sistema de identidad (logo, color, tipografía, aplicaciones) → Galería en grilla editorial asimétrica → Resultados medibles → Créditos → "Siguiente caso" (transición directa).

### 5.3 Contacto — brief guiado

Formulario por pasos: tipo de proyecto → presupuesto estimado → plazo → datos. Validación al salir del campo, honeypot anti-spam, confirmación clara.

---

## 6. Stack técnico

| Capa | Elección | Por qué |
|---|---|---|
| Framework | **Astro 7** (salida estática) | HTML estático = ideal para cPanel; cero JS por defecto, JS solo donde hay interacción (islas) |
| Componentes interactivos | **React** en islas | Necesario para Motion |
| Micro-interacciones | **Motion** (ex Framer Motion) | Springs, gestos, `layout`, `AnimatePresence` |
| Coreografía de scroll | **GSAP + ScrollTrigger + Flip** | Pin, scrub y elemento compartido; Motion no cubre bien estos casos |
| Scroll suave | **Lenis** | Estándar en webs de estudio; se desactiva con reduced-motion |
| Estilos | **Tailwind CSS v4** + tokens CSS propios | Tokens del punto 3 como fuente de verdad |
| Contenido | **Astro Content Collections (MDX)** | Cada caso = un archivo; agregar proyectos sin tocar código |
| Imágenes | `astro:assets` → AVIF/WebP + `srcset` | Rendimiento |
| Formulario | **PHP en el mismo cPanel** (`/api/contact.php` + SMTP) | Sin servicios externos; cPanel ya trae PHP |
| Transiciones de página | Astro `<ClientRouter />` (View Transitions) | Navegación tipo SPA sin perder HTML estático |

**Alternativa descartada: Next.js con export estático.** Funciona, pero en export estático pierdes optimización de imágenes y SSR, y envía más JS a cada página. Para una web de portfolio en hosting compartido, Astro rinde más con menos.

---

## 7. Despliegue en cPanel con Git Version Control

**Problema:** el hosting compartido de cPanel normalmente no tiene Node para compilar Astro. No se compila en el servidor.

**Solución:** compilar en GitHub Actions y que cPanel reciba solo el resultado.

```
main (código fuente)
   │  push
   ▼
GitHub Actions: npm ci → astro build → publica /dist en la rama `production`
   │
   ▼
cPanel › Git Version Control (repo clonado, rama `production`)
   │  "Update from Remote" + "Deploy HEAD Commit"
   ▼
.cpanel.yml copia los archivos a ~/public_html
```

`.cpanel.yml` (va en la raíz de la rama `production`):

```yaml
---
deployment:
  tasks:
    - export DEPLOYPATH=/home/USUARIO/public_html/
    - /bin/cp -R * $DEPLOYPATH
    - /bin/cp .htaccess $DEPLOYPATH
```

Automatización opcional: al final del workflow, llamar a la UAPI de cPanel (`VersionControl/update` y `VersionControlDeployment/create`) con un token de API guardado en GitHub Secrets, así el deploy es 100% automático. Validar con el proveedor que el token de API esté habilitado.

`.htaccess`: HTTPS forzado, URLs limpias, caché larga para `/_astro/*` (archivos con hash), compresión, cabeceras de seguridad, `ErrorDocument 404`.

**Regla:** la rama `production` la escribe solo el CI. Nunca se edita a mano (cPanel exige árbol limpio para desplegar).

---

## 8. Estructura del repositorio

```
/
├─ .github/workflows/deploy.yml
├─ public/               fonts, favicon, .htaccess, api/contact.php
├─ src/
│  ├─ content/work/      casos en MDX
│  ├─ components/
│  │  ├─ ui/             botón, link, filete, etiqueta (átomos)
│  │  ├─ blocks/         hero, case-stack, capabilities, marquee… (organismos)
│  │  └─ motion/         preloader, cursor, page-transition, magnetic (islas React)
│  ├─ layouts/
│  ├─ pages/
│  ├─ lib/motion/        tokens de easing/duración, hooks, reduced-motion
│  └─ styles/tokens.css
└─ docs/PLAN.md
```

---

## 9. Presupuesto de calidad (criterio de "listo")

| Métrica | Objetivo |
|---|---|
| Lighthouse Performance (móvil) | ≥ 90 |
| LCP | < 2.0 s |
| CLS | < 0.05 |
| JS en Home | < 120 KB gzip |
| Accesibilidad | WCAG 2.2 AA, navegación por teclado, foco visible, reduced-motion |
| SEO | Metadatos por página, OG images, sitemap, schema `Organization` + `CreativeWork` |

---

## 10. Plan de acción por fases

| Fase | Entregable | Depende de |
|---|---|---|
| **F0 · Contenido** | Casos (mín. 6), servicios, datos reales, equipo, textos, idiomas | Cliente |
| **F1 · Sistema de diseño** | Tokens, tipografía, grilla, logo en SVG, moodboard de motion | F0 parcial |
| **F2 · Pipeline primero** | Repo + Actions + cPanel + `.cpanel.yml` desplegando un "hola mundo" | Accesos cPanel |
| **F3 · Base** | Layout, nav, footer, transiciones de página, Lenis, tokens de motion | F1, F2 |
| **F4 · Home** | Las 10 secciones | F3 |
| **F5 · Trabajo** | Índice Grid/Lista + plantilla de caso + 6 casos cargados | F3, F0 |
| **F6 · Servicios, Estudio, Contacto** | Páginas + `contact.php` | F3 |
| **F7 · Pulido** | Pase de motion, accesibilidad, rendimiento, móviles | F4–F6 |
| **F8 · Lanzamiento** | SEO, Analytics, Search Console, QA cruzado, dominio | F7 |

F2 va antes que el diseño fino a propósito: el riesgo técnico real del proyecto es el despliegue en cPanel, y se elimina el primer día.

---

## 11. Lo que necesitamos del cliente

- [ ] Logo en **SVG** (el PNG no sirve para animar los cortes).
- [ ] Mínimo 6 proyectos con imágenes en alta, ficha y resultados.
- [ ] Datos reales: años, marcas atendidas, países/sectores.
- [ ] Servicios y forma de trabajo.
- [ ] Fotos del equipo/estudio (no stock).
- [ ] Showreel (opcional, eleva mucho el hero).
- [ ] Idiomas: ¿solo español o ES/EN?
- [ ] Dominio + acceso a cPanel (y si el plan permite tokens de API).
