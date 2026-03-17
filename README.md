# A11y Podcast Web Project

Este es el proyecto web creado para la práctica del Módulo 9 de Diseño de Interfaces Web, enfocado en alojar un podcast sobre Accesibilidad Web (A11y).

## Tecnologías Utilizadas
- **React** (inicializado con Vite) para la estructura orientada a componentes.
- **HTML5 Semántico** para garantizar una accesibilidad y estructura robusta.
- **CSS3** (Standard Vanilla CSS) implementando un diseño moderno *Glassmorphism* en modo oscuro, completamente responsivo.

## Elementos Implementados
1. **Reproductor de Audio (Podcast):** Se implementó usando la etiqueta `<audio>` de HTML5 con controles integrados para garantizar accesibilidad desde el teclado. Además, se configuró `preload="metadata"` para optimizar la carga, y tiene la semántica y etiquetado ARIA (`aria-label`) adecuados.
2. **Transcripción:** Se ha añadido un componente de transcripción estructurado semánticamente, que permite a todos los usuarios, incluyendo personas sordas o en entornos ruidosos, seguir el diálogo. El diseño de la interfaz permite su fácil visualización junto al reproductor.
3. **Vídeo Promocional (Trailer):** Se incorporó un trailer del podcast usando la etiqueta `<video>` con soporte para póster y subtítulos a través de `<track>`.

## Verificación de Accesibilidad (WCAG AA)
- **Navegación por teclado:** Todo el control multimedia (audio y video) soporta la navegación con la tecla `Tab`. Los estados `:focus` y `:focus-visible` han sido mejorados en CSS para ser altamente evidentes (borde principal azul/primary).
- **Semántica HTML:** Cada sección principal está categorizada utilizando elementos como `<header>`, `<main>`, `<section>`, y `<footer>`.
- **Contraste de colores:** La paleta de colores oscuros (*Slate 900* de fondo con texto *Slate 50*) garantiza un radio de contraste muy superior a mínimo requerido por el estándar WCAG AA (4.5:1).
- **Atributos ARIA:** Se añadieron atributos adicionales donde fue necesario (ej. `aria-labelledby`, `aria-label`).
- **Enlace "Skip to content":** Se configuró un enlace invisible al principio de la página (solo visible si obtiene foco) para saltar el menú de navegación, un estándar en páginas web accesibles.

## Construcción y Despliegue
- Para prepararlo para producción: `npm run build`.
- El resultado se encontrará en el directorio `dist/`, el cual puede ser servido estáticamente en cualquier plataforma que soporte hosting de estáticos como Vercel, Netlify, Github Pages, Cloudflare Pages o una Raspberry Pi.
