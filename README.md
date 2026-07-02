# Chaparri · Vida Silvestre

Sitio web informativo y promocional para la **Reserva Ecológica de Chaparri** (Lambayeque, Perú).
Diseño editorial adventure-first con animaciones cinematográficas, scroll horizontal, mapa interactivo y galería con lightbox.

---

## Inicio rápido

```bash
# Opción 1: abrir directamente
open index.html

# Opción 2: servidor local (recomendado para que las rutas funcionen bien)
python3 -m http.server 8000
# luego visita http://localhost:8000
```

---

## Estructura del proyecto

```
chaparri-website/
├── index.html                  ← Página principal bilingüe (ES / EN)
├── README.md
└── assets/
    ├── css/                    ← 6 hojas de estilo modulares
    │   ├── reset.css           ← Reset y normalización
    │   ├── variables.css       ← Paleta, tipografía, easings, espaciado
    │   ├── typography.css      ← Escala tipográfica
    │   ├── components.css      ← Botones, nav, loader, cursor, marquee
    │   ├── sections.css        ← Estilos por sección + responsive
    │   └── animations.css      ← Reveal animations + reduced-motion
    ├── js/                     ← 6 scripts modulares
    │   ├── main.js             ← Loader + animaciones hero + form
    │   ├── scroll.js           ← Lenis smooth scroll + GSAP ScrollTrigger
    │   ├── lang.js             ← Switcher bilingüe ES / EN
    │   ├── map.js              ← Mapa interactivo con popups
    │   ├── gallery.js          ← Lightbox con filtros y navegación
    │   └── cursor.js           ← Cursor custom blend-mode
    └── mockups/                ← 4 mockups (SVG + PNG + JPG)
        ├── mockup-hero.png           1920×1080
        ├── mockup-biodiversidad.png  1920×1080
        ├── mockup-mapa.png           1920×1080
        └── mockup-full.png           1200×9000 (scroll completo)
```

---

## Stack

- **HTML5 semántico** sin frameworks
- **CSS3** con custom properties, grid, container queries
- **JavaScript vanilla** + **GSAP 3.12** + **ScrollTrigger** + **Lenis** (smooth scroll)
- **Sin Tailwind / sin React** — todo el CSS es a medida para máximo control

---

## Secciones del sitio

| # | Sección | Animación / Interacción |
|---|---------|------------------------|
| 1 | Hero | Imagen con zoom parallax, título reveal letra por letra, marquee de especies |
| 2 | Stats | Contadores numéricos animados (7,000+ ha, 220+ especies, 40+ años, 85+ endémicas) |
| 3 | La Reserva | Layout asimétrico con badge "2001" flotante y cita del fundador |
| 4 | Biodiversidad | Scroll horizontal con drag, 5 cards de especies emblemáticas |
| 5 | Experiencias | Grid de 6 cards con image reveal y hover lift |
| 6 | Galería | Masonry grid con 4 filtros y lightbox con navegación por teclado |
| 7 | Timeline | Línea de tiempo horizontal con 7 hitos de la reserva |
| 8 | Mapa Interactivo | SVG con 6 puntos clicables, sidebar de puntos y popups |
| 9 | Visítanos | Cards de info práctica + formulario de reserva |
| 10 | Conservación | CTA con imagen de fondo y donación |
| — | Footer | Newsletter animado + grid de enlaces |

---

## Animaciones implementadas

- Loader con logo animado y barra de progreso
- Cursor custom con mix-blend-mode (desktop con hover)
- Scroll progress bar fija
- Smooth scroll (Lenis)
- Reveal on scroll (IntersectionObserver + GSAP)
- Stagger fade-in
- Image scale on hover
- Scroll horizontal con drag (biodiversidad)
- Hero parallax con scrub
- Contadores numéricos animados
- Marquee infinito de especies
- Page transition en formularios

---

## Bilingüe ES / EN

- Switcher animado en el nav (ES / EN)
- Persistencia con `localStorage`
- Detección automática por `navigator.language`
- Todos los textos de usuario con atributos `data-es` y `data-en`
- El mapa, galería y formulario se actualizan al cambiar idioma

---

## Cómo personalizar

### Cambiar colores
Edita `assets/css/variables.css` — todas las variables de paleta están en `:root`.

### Cambiar tipografías
- Las fuentes se cargan desde Google Fonts en `index.html`
- Las familias CSS están en `--font-display` y `--font-body` en `variables.css`

### Cambiar imágenes
Todas las URLs de Unsplash están en `index.html` con el formato:
`https://images.unsplash.com/photo-XXXXX?w=...`
Reemplaza con tus fotos locales en `assets/img/`.

### Cambiar textos
Todos los textos tienen atributos `data-es` y `data-en`. Edita el HTML directamente.

---

## Compatibilidad

- Chrome / Edge / Safari / Firefox últimas versiones
- Mobile responsive (breakpoints: 1024, 900, 768, 640, 500)
- Soporta `prefers-reduced-motion` para usuarios sensibles a animaciones
- Sin dependencias de backend — funciona 100% client-side

---

## Próximos pasos sugeridos

1. Reemplazar las imágenes de Unsplash con fotos reales de la reserva
2. Conectar el formulario a un endpoint (Formspree, Resend, etc.)
3. Añadir Google Analytics o Plausible
4. Optimizar las imágenes con WebP / AVIF
5. Configurar dominio y SSL
6. Añadir Open Graph / Twitter Cards para compartir en redes

---

Hecho con 🌿 en Lambayeque · 2024
