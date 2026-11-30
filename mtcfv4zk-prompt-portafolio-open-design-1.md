# Prompt para Open Design — Portafolio UI/UX de Adis

Cópialo y pégalo tal cual en Open Design. Donde diga "[COMPLETAR]" es información que tú debes rellenar (bio, taglines, datos de contacto, descripciones de proyectos).

---

## PROMPT

Actúa como un diseñador UI/UX senior especializado en portafolios de diseño con enfoque en conversión de clientes freelance internacionales. Diseña un **landing page único con scroll** (una sola página, sin subpáginas) para el portafolio profesional de una diseñadora UI/UX.

### Identidad de marca
- Logo: monograma "AVP" con hoja y destellos decorativos, estilo elegante y femenino, tipografía serif clásica combinada con líneas orgánicas.
- Paleta de color:
  - Caramelo (acento cálido / CTA): `#C07F45`
  - Papaya Whip (crema / fondos claros): `#FCEDD6`
  - Baby Blue (acento fresco / detalles): `#97C6E0`
  - Tono oscuro elegante para secciones oscuras: marrón espresso profundo o casi-negro cálido (ej. `#2B1B12` o `#1F1A17`), con texto en tono crema `#FCEDD6` sobre estas secciones.
- Estilo tipográfico: una serif decorativa elegante para titulares (estilo "Playfair Display", "Cormorant Garamond" o similar), combinada con una sans-serif suave y redondeada para cuerpo de texto (estilo "Quicksand", "Poppins" o "Nunito"), y opcionalmente una script fina para acentos/firma (estilo "Parisienne" o "Alex Brush"). Si tienes las fuentes reales de las capturas de referencia, indícalas al tool; si no, usa estas equivalencias de Google Fonts.
- Motivos decorativos recurrentes: hojas finas, destellos/estrellas de 4 puntas, líneas curvas orgánicas — usarlos como elementos flotantes sutiles, no como protagonistas.

### Estructura del sitio (single page, scroll)
1. **Hero**: logo AVP animado sutilmente al cargar (fade + leve movimiento), nombre, tagline corta, CTA principal ("Trabajemos juntos" o similar) que ancla al formulario de contacto. Fondo mixto: puede iniciar en tono oscuro elegante con destellos animados sutiles.
2. **Sobre mí**: sección clara/crema, foto o ilustración, bio breve, metodología de trabajo. [COMPLETAR: texto de bio]
3. **Servicios / especialidades**: tarjetas o lista con iconografía ligera relacionada a UI/UX (wireframes, design systems, apps móviles, branding).
4. **Proyectos destacados** (4 proyectos): sección alternando fondo oscuro/claro por proyecto o por bloque, cada proyecto con: título, breve descripción, rol, herramientas usadas, imagen/mockup destacado, link o "ver caso completo". Usa exactamente estos 4 proyectos, en este orden:

   **Proyecto 01 — FitLife Landing Page**
   *UI/UX · Landing Page Responsiva · 3 Breakpoints*
   Landing page responsiva para una app ficticia de fitness personal, diseñada en Desktop (1440px), Tablet (768px) y Móvil (390px), con identidad visual moderna y enérgica. Paleta: morado vibrante `#6C63FF` como color primario, rosa intenso `#E53E7A` como acento, sobre fondo oscuro `#1E1E2E`. Tipografía Inter (Bold/Regular). Cinco secciones: Navbar, Hero, Features, CTA y Footer, adaptadas a cada resolución priorizando coherencia visual y usabilidad móvil.
   Herramientas: Figma (Free), Unsplash, Icons8. Enfoque: diseño web responsivo, sistemas de columnas, Auto Layout.

   **Proyecto 02 — Hair Care App**
   *UI/UX · App Móvil iOS · Design System · Prototipo Interactivo*
   App móvil de diagnóstico y cuidado capilar personalizado, diseñada desde cero con un Design System propio: 9 estilos de color (Coral, Sol, Blush, Chocolate, Ivory, Cielo, Lila), 4 gradientes exclusivos (Sunset, Blossom, Brownie, Morning), 6 estilos tipográficos combinando Playfair Display (títulos) con Plus Jakarta Sans (UI), y componentes con animaciones integradas (botones con Smart Animate, Bottom Navigation con indicador deslizante coral, Input Fields con validación visual). 5 pantallas: Splash, Onboarding, Home, Diagnóstico y Resultados, con prototipo interactivo (transiciones Dissolve, Smart Animate).
   Herramientas: Figma (Free), Unsplash, Iconify. Enfoque: Design System, componentes reutilizables, prototipado avanzado.

   **Proyecto 03 — Identidad de marca: Hair Care (logo)**
   *Branding · Diseño de identidad visual*
   El logo nace de la unión entre belleza, cuidado capilar y sofisticación: monograma "HC" que integra sutilmente un mechón de cabello con formas botánicas, representando el vínculo entre cabello, cuidado y naturaleza. Círculo abierto como elemento de unión y equilibrio; formas orgánicas que aportan delicadeza. Tipografía serif elegante combinada con paleta cálida — beige, rosa suave, dorado y marrón. Concepto central: "Cuidado, belleza y naturaleza unidos en una identidad elegante." Palabras clave: elegante, femenina, premium, natural, sofisticada, delicada, cuidado.
   Presentar como caso de diseño de identidad completo (no solo el logo): mostrar cómo las decisiones visuales parten del concepto, el público y la personalidad de marca.

   **Proyecto 04 — Identidad de marca: La Verde (logo)**
   *Branding · Diseño de identidad visual*
   El nombre "La Verde" nace de una expresión cubana relacionada con recibir una indicación acertada. El símbolo se construye alrededor de un pin de mapa como representación de orientación, descubrimiento y decisión — no un ícono genérico, sino un símbolo propio y memorable pensado para funcionar como ícono de app y elemento de navegación digital. Dirección visual minimalista, limpia y contemporánea que equilibra cinco atributos: premium, innovadora, cercana, fresca y confiable. Concepto central: "La indicación correcta, en el momento correcto." Palabras clave: premium, innovadora, cercana, fresca, confiable, minimalista, moderna, sencilla.
   Presentar el caso mostrando el proceso de construcción del símbolo desde cero, documentando el razonamiento detrás de cada decisión (este proyecto reemplazó una propuesta anterior perdida, y debe mostrarse como una oportunidad de mejora y justificación más sólida).
5. **Testimonios** (si aplica): opcional, dejar espacio reservado con diseño listo aunque esté vacío. [COMPLETAR o dejar en blanco]
6. **Contacto**: formulario de contacto (nombre, email, mensaje) como CTA principal del sitio, en sección con fondo del color caramelo o crema, destacado visualmente. [COMPLETAR: copy del formulario, email de respaldo]
7. **Footer**: logo pequeño, redes sociales, copyright. [COMPLETAR: enlaces a redes/portafolio adicionales]

### Animaciones (nivel moderado)
- Parallax ligero en el hero y en transiciones entre secciones oscuras/claras.
- Transiciones suaves de scroll (fade-in + slide-up al entrar elementos en viewport).
- Microinteracciones en botones y tarjetas de proyecto (hover con leve escala o cambio de color).
- Destellos/hojas decorativas con animación sutil tipo flotación, sin saturar la composición.
- Evitar animaciones agresivas o que ralenticen la carga; priorizar elegancia sobre espectacularidad.

### Tono visual general
- Femenino, elegante, cálido y profesional — no infantil, no genérico.
- Contraste entre secciones oscuras (para impacto y elegancia) y secciones claras/crema (para respirar y mostrar contenido de proyectos con claridad).
- Espacios en blanco generosos, jerarquía tipográfica clara, composición asimétrica sutil inspirada en el logo.
- Idioma del sitio: español.
- Público objetivo: aún abierto (freelance internacional en general) — el copy debe ser profesional y adaptable a cualquier tipo de cliente, sin dirigirse a un nicho específico.

### Entregable esperado
Landing page completa, responsive (mobile-first), con las 7 secciones descritas, usando la paleta y tipografía indicadas, lista para conectar el formulario de contacto a un servicio de envío de emails.

---

### Notas para ti (Adis) — no forman parte del prompt
- Los 4 proyectos ya están integrados en la sección 4 con sus paletas y tipografías propias (FitLife: morado/rosa sobre oscuro con Inter; Hair Care App: paleta cálida con Playfair Display + Plus Jakarta Sans; los dos logos con sus paletas respectivas). Esas paletas son de cada proyecto individual — la identidad general del sitio (hero, sobre mí, contacto, footer) sigue usando tu paleta AVP (caramelo/crema/azul bebé + oscuro elegante).
- Si Open Design te pide las fuentes exactas del logo AVP y no las tienes descargadas, usa las equivalencias de Google Fonts sugeridas arriba.
- Puedes ajustar el CTA del hero y el copy del formulario a tu gusto — dejé placeholders para que no pierdas tiempo escribiendo desde cero dentro del prompt.
- Aún te falta completar: bio de "Sobre mí", copy del formulario de contacto, y enlaces de redes/footer.
