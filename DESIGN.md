# Design — abogadosdemigracion.com

**Qué es:** guía de diseño, contenido y ejecución de las landings de `abogadosdemigracion.com` (marca **Colombian Passport**). Es la referencia para crear, editar y revisar páginas del sitio. El Brand Kit de marca (logos, paleta para Canva y piezas) sigue en `Visa-de-Pensionado---Checklist-de-Documentos/docs/marca/brand-tokens.md` del repo SOFI.

**Actualizado:** 2026-12-23. **Fuentes:** `visa.css`, los `styles.css` de las landings nuevas (`residencia-colombiana`, `visa-m-colombia`, `visa-nomada-digital`, `arraigo-laboral-espana`, `en/colombian-residency`, `en/digital-nomad-visa`), `README.md`, `HANDOVER.md`, `alejo-user-loop/global/03-reglas-de-operacion.md` y el criterio de Alejo.

---

## 1. El norte

Toda landing existe para tres cosas:

1. **Generar leads por WhatsApp.**
2. **Vender la consulta estratégica de $80 USD** (100 % abonable si se contrata).
3. **Transmitir confianza:** contratar un abogado es una decisión inteligente y **Camila Ocampo / Colombian Passport** es la firma correcta para contratar.

**Principios de diseño:**

- **Que se entienda de verdad.** El visitante debe salir sabiendo qué visa o trámite le aplica, qué necesita y cuál es el siguiente paso. Si parece una ficha de trámite o una checklist, no sirve.
- **Simple primero.** HTML, CSS y JS nativos. Sin frameworks, sin librerías visuales, sin efectos decorativos que no expliquen algo.
- **Prueba antes que promesa.** Hechos verificables, reseñas reales enlazadas, autoría con nombre, tasas explicadas. Nunca prometer aprobación.
- **Datos reales.** Precios, tasas, plazos y requisitos salen de SOFI, de un brief validado o de Camila/fuente oficial. Lo pendiente no se publica como cierto.
- **Móvil primero.** El caso típico se lee en teléfono, muchas veces desde Venezuela, Colombia, España o EE. UU.
- **Sobrio y editorial.** Azul marino, dorado como acento, serif de Georgia para títulos, mucho aire. Nada de gamificación, muñequitos, 8-bit ni estética de dashboard.

**Regla de oro:** cada afirmación legal, precio, tasa o tiempo tiene fuente y fecha. Lo que no está validado se marca como pendiente y no sale al aire.

---

## 2. Dos generaciones visuales

El sitio convive con dos sistemas. **No se mezclan** y las landings nuevas nacen directamente en el sistema nuevo.

| | **Legacy (oct-2026)** | **Sistema editorial nuevo (dic-2026)** |
|---|---|---|
| Dónde | Home, `/consulta/`, `/reservar/`, 15 landings ES y sus EN | `/residencia-colombiana/`, `/en/colombian-residency/`, `/visa-m-colombia/`, `/visa-nomada-digital/`, `/en/digital-nomad-visa/`, `/arraigo-laboral-espana/` (+ `/guia/`) |
| CSS | `visa.css` compartido (fuente única) | `styles.css` propio de la landing (copiado del prototipo/landing reciente) + `app.js` y `assets/` locales |
| Estructura | Navbar blanca sticky, hero centrado, secciones con títulos centrados y subrayado dorado, planes/precio, FAQ, CTA final oscuro | Header sticky con logo, hero en dos columnas (copy + formulario o mapa de ruta sobre azul marino), secciones amplias, bloque de consulta azul marino, FAQ, footer canónico |
| Regla de edición | Todo lo compartido va a `visa.css`; solo se permite un mini bloque `<!-- PAGE-SPECIFIC -->` por página. Nada de `<style>` duplicado | Se edita el `styles.css` de esa landing; si un patrón sirve para varias, se copia del prototipo y se documenta aquí |
| Estado | **Mantenimiento**: no rediseñar ni migrar sin pedido explícito | **Estándar para landings nuevas** |

- **Landing nueva → sistema nuevo.** Tomar como base `prototype/arraigo-sociolaboral/` o `prototype/residencia-colombiana/` en `cluetrain-mvp1`.
- **No migrar** una landing legacy al sistema nuevo por iniciativa propia.
- Los antiguos `extras.js` / `extras-en.js` están huérfanos: no usarlos.
- En `visa.css` quedan reglas históricas de `.plan3`; el modelo vigente es **precio único** (ver §6).

---

## 3. Marca y tokens

### 3.1 Paleta

Tokens base usados por las landings nuevas (`:root`):

| Token | Hex | Uso |
|---|---|---|
| `--navy` | `#0F2040` | Títulos, botón primario, hero-form-card, bandas de consulta, enlaces |
| `--navy-2` | `#18325C` | Apoyo (hover/superficies oscuras) |
| `--gold` | `#C8A96A` | Acento: subrayado de títulos, botones sobre azul, bordes superiores, foco, estrellas |
| `--gold-dark` | `#A78445` | Eyebrows y texto dorado sobre fondo claro (contraste) |
| `--gold-soft` | `#FBF5E8` | Fondos suaves de badges y cajas de aviso |
| `--ink` | `#1E293B` | Texto principal |
| `--slate` | `#475569` | Subtítulos y párrafos secundarios |
| `--muted` | `#64748B` | Metadatos y texto terciario |
| `--line` | `#E2E8F0` | Líneas, bordes y separadores |
| `--paper` / `--paper-2` | `#FFFFFF` / `#F8FAFC` | Superficies y fondo de página |
| `--cream` | `#FBF8F1` | Gradiente cálido del hero |
| `--green` / `--green-dark` / `--green-soft` | `#16A34A` / `#15803D` / `#F0FDF4` | Solo confirmaciones/éxito; WhatsApp va en `#1F9D55` en botones nuevos |
| WhatsApp legacy | `#22C55E` | Solo botones/`waFloat` en páginas legacy |
| Footer | `#1F2937` / texto `#9CA3AF` | Bloque de footer canónico |

**Reglas de color:**

- **60-30-10:** 60 % blanco/gris claro, 30 % azul marino, 10 % dorado.
- **Dorado = acento**, nunca fondo completo de una sección.
- **Verde = solo WhatsApp y estados de éxito/confirmación.** Nunca títulos, nunca decoración.
- **Prohibido** usar amarillo/rojo/azul bandera (salvo el pin del logo), meter grises/azules nuevos o convertir el sitio en un arcoíris de badges.
- El azul marino y el dorado son los mismos del Brand Kit (`brand-tokens.md`); los tonos de apoyo de arriba son tokens de interfaz, no paleta de marca para Canva.

### 3.2 Tipografía

Sin fuentes externas. Solo dos familias del sistema:

| Rol | Fuente | Peso / uso |
|---|---|---|
| Títulos, números grandes, citas editoriales | **Georgia**, `"Times New Roman", serif` | **400** (nunca bold en H1/H2); `letter-spacing: -.015em` en H1; números de precio y pasos |
| Cuerpo, botones, labels, formularios, nav | **Arial**, Helvetica, sans-serif | 400/700; labels de formulario en 700 |

**Escala nueva (referencia):**

- H1 hero: `clamp(2rem, 4.4vw, 3.35rem)`, line-height `1.06`, máx. ~14–16ch.
- H2 sección: `clamp(1.75rem, 3.5vw, 2.35rem)`, line-height `1.18`.
- H3 tarjeta: `1.1–1.35rem` serif.
- Cuerpo: `0.95–1rem`, line-height `1.6`; subtítulos `0.98rem` en `--slate`.
- Eyebrow: `0.73rem`, 700, uppercase, tracking `.13em`, color `--gold-dark` (o `--gold` sobre azul).
- Botones: `0.95rem` / 700.
- Máximo de lectura: ~68ch en párrafos largos.

**Escala legacy (referencia):** H1 `2.4rem` (`3rem` desde 768px) Georgia 400; subtítulo Arial; títulos de sección `1.875rem` (`2.25rem`) Georgia 400 con subrayado dorado de 64×3 px; cuerpo Georgia/Arial según bloque.

### 3.3 Espaciado, rejilla y forma

- Contenedor nuevo: `max-width: 1120px`, padding lateral `24px`.
- Contenedor legacy: `max-width` responsive hasta `1280px`.
- Secciones: `padding` vertical `4.8–5.5rem`; hero compacto `2rem 0 2.3rem`.
- Rejilla hero nuevo: 1 columna en móvil; desde `960px`, `1.12fr .88fr` con gap `3rem`.
- Radios: botones `9px`; tarjetas `14px`; tarjeta de hero y bloques destacados `18px`; inputs `8px`.
- Sombras: una sombra amplia y suave solo para la tarjeta del hero (`0 24px 48px -24px rgba(15,32,64,.55)`); el resto se apoya en bordes de 1 px.
- Altura táctil: botones `min-height: 44–52px`; `btn-lg` 52px.
- Breakpoints nuevos de referencia: `520px` (fila de inputs), `680–720px`, `820px` (consult-grid), `920px` (nav), `960px` (hero).
- Movimiento: transiciones de `140–180ms ease` solo en hover/foco; respetar `prefers-reduced-motion: reduce`.

---

## 4. Componentes

### 4.1 Header y navegación

- Header sticky blanco con borde inferior `1px var(--line)`; altura mínima `76px` en el sistema nuevo (`5rem` en legacy).
- Logo `logo-cp.svg` (con `onerror` a `logo-cp.png`), altura ~44px en nuevo / 45px en legacy. Navbar con enlaces Arial 700 `0.88rem`; CTA de nav en azul marino.
- ES: CTA de nav **“Consulta legal”**; EN: **“Legal Consultation”**. El ancla de precios es `#planes` en legacy (texto “Precio”/“Price”).
- En páginas nuevas: enlace de salto `skip-link` y foco visible (`:focus-visible` con outline dorado de 3px).

### 4.2 Hero

**Sistema nuevo (dos columnas):**

- Izquierda: eyebrow dorado + H1 Georgia + subtítulo + acciones + prueba de consulta (estrellas/reseñas).
- Derecha: `.hero-form-card` azul marino con borde `#29446E`, radio 18px y sombra; dentro: kicker dorado, H2 serif blanco, subtítulo claro, formulario y nota de confianza. Alternativa: `.hero-map` con la ruta V→M→R o los pasos clave.
- Fondo: degradado de blanco a `--cream` con halo dorado muy suave; sin fotos de fondo.

**Legacy (centrado):**

- Badge de confianza en píldora crema con borde dorado y estrellas; H1 azul marino; subtítulo en `--slate`; dos CTAs: azul marino (consulta) y verde WhatsApp; debajo, secciones de hechos/beneficios.

### 4.3 Formulario de captación

- **Siempre nativo** (`<form method="post">`) a `https://us-central1-visa-pensionado-dev-16.cloudfunctions.net/leadsCapture`; `app.js` mejora la experiencia y conserva el POST nativo si no hay JS.
- Campos visibles mínimos: **nombre**, **correo**, **mensaje (“Cuéntanos brevemente tu caso”, máx. 1800)**, checkbox de privacidad obligatorio. Menos fricción: no pedir datos que no se van a usar.
- **Atribución de producto:** el formulario hero/general (arriba) de una landing que cubre varias visas envía `producto=ONE-ON-ONE-CONSULTATION`; el formulario de ruta (abajo) envía el `productId` de la primera visa de la ruta elegida (`meta.route.key`) y se actualiza en `prepareRouteFields()`. Landings de una sola visa mantienen su `productId`; Nómada Digital distingue `VND-EMP`/`VND-OWN` por perfil. Tabla de rutas en `app.js` (`ROUTE_PRODUCT`); los casos sin producto SOFI usan `ONE-ON-ONE-CONSULTATION` como fallback temporal documentado.
- Campos ocultos obligatorios: `producto` (ID SOFI exacto), `lang`, `landing`, `formId` (en allowlist de SOFI), `redirect`, `consentPolicy`, `privacyPolicyVersion`, `marketingOptIn`, `submissionId`, `meta` (JSON con ruta/perfil si aplica), `referrer`, `firstTouch`, `lastTouch`, UTMs/click IDs y honeypot `hp`.
- La landing debe manejar `?lead=ok` / `?error=*` y mostrar estados `role="alert"`/`role="status"` accesibles.
- Copia: “Cuéntanos tu caso y te escribimos”, tono humano, sin prometer respuesta instantánea ni envío automático de correo si no está implementado.
- La consulta de $80 se reserva aparte (modal o flujo de reserva), no se mezcla con el formulario de captación.

### 4.4 Consulta estratégica ($80) y reserva

- Bloque `.consult-band` azul marino: eyebrow dorado, H2 serif blanco, bullets cortos (“si decides contratar, la consulta se abona a tu servicio”), botón dorado **“Reservar mi consulta”** que abre el modal con la agenda real de Camila (iframe de Google Calendar) en las landings nuevas.
- En páginas legacy el CTA lleva a `/consulta/` y de ahí a `/reservar/` (la agenda solo vive en la página de reserva; `/reservar/` y `/en/booking/` son `noindex` y fuera del sitemap).
- No duplicar la agenda ni enlazar directo a `calendar.app.google` desde otras páginas legacy.
- El precio de la consulta se muestra como **$80 USD** y “100 % abonable si contratas”.

### 4.5 Prueba, autoría y confianza

- **Reseñas de Google:** banner que enlaza al perfil real de Google; no se copian citas, nombres ni fotos de Google Maps sin permiso. El texto propio puede mencionar la valoración de forma verificable.
- **Autora / abogada:** tarjeta `.author-card` con avatar/iniciales, nombre (Camila Ocampo Matiz o abogada colaboradora, p. ej. Claudia González López en arraigo), especialidad y firma. Sin email/teléfono personal si no se autorizó.
- **Facts y requisitos:** tarjetas `.fact` / `.req-card` con borde superior dorado, número/etiqueta en Arial 700 y dato en serif o sans; pasos con `.step-num` circular azul marino.
- **CTA de confianza:** “Habla con una abogada”, “Revisamos tu caso”, “Diagnóstico de viabilidad”. No “garantizamos tu visa”, no “aprobación asegurada”.
- **Aviso de no afiliación y tasas aparte:** siempre en footer; en páginas con trámites oficiales se enlaza al portal SITAC con “haz clic aquí”.

### 4.6 CTA, WhatsApp y footer

- **Botón flotante `waFloat`:** aparece a los 4 s o con scroll; círculo verde, tooltip azul marino, mensaje pre-rellenado por página; cierre accesible. El verde no se usa para nada más que WhatsApp/éxito.
- **Footer canónico** (idéntico en todo el sitio, en sistema nuevo y legacy): fondo `#1F2937`, logo CP sobre recuadro blanco, “Colombian Passport”, datos de Camila (NIF, dirección en Lugo, firma registrada en España, atención 100 % online, email y TPA), aviso legal completo (no afiliación a FBI, Departamento de Justicia de EE. UU., Cancillería, Migración Colombia ni entidades gubernamentales; miembros de Colbar; honorarios por asesoría y acompañamiento, no tasas oficiales; enlace a SITAC “haz clic aquí”), columna “Explora más” (Sitio principal `.com.co`, bio de Camila, sala de prensa, Política de Privacidad, Términos y Condiciones) y copyright.
- No enlazar a competidores ni a plataformas externas clicables (Lawzana, share.google, etc.). Las menciones propias de Lawzana se mantienen como texto.

### 4.7 Selector de ruta y resultado (landings de residencia / Visa M / Nómada)

- Selector con tarjetas de perfil con foto local (`cp-photo-*`), selección inequívoca (borde dorado, check) y panel de resultados.
- La ruta no se muestra hasta que el usuario elige; en Pareja hay pregunta obligatoria “¿Casados o en unión libre?” antes de mostrar la Visa C / Compañero permanente.
- Resultado: badge de ruta, pasos numerados, tiempo y costos, advertencia legal y CTA de correo con `meta.route` (`formId` propio en allowlist) y consentimiento.

---

## 5. Anatomía de una landing de servicio nueva

Orden recomendado (no rígido si el brief pide otra cosa):

1. `skip-link` + `site-header` (logo, nav, CTA).
2. **Hero:** eyebrow + H1 + subtítulo + acción principal + formulario o mapa de ruta.
3. **Banner de reseñas en Google** (enlace externo, sin copiar contenido).
4. **Qué es / a quién sirve** con respuesta directa y sin jerga.
5. **Requisitos y pasos** en tarjetas; lo que falta se explica con claridad.
6. **Precio y tasas** (solo si están aprobados para esa landing; tasas aparte).
7. **Quién lleva tu caso** (autoría) y prueba verificable.
8. **FAQ** con preguntas reales y schema `FAQPage`; respuestas claras, sin prometer aprobación.
9. **Banda de consulta $80** con modal de reserva.
10. **Footer canónico** + `waFloat`.

En landing legacy: navbar → hero centrado con badge y dos CTAs → hechos/beneficios → cómo trabajamos → reseñas → precio único/tabla → FAQ → CTA final → footer → `waFloat`. No reintroducir planes/nombres antiguos.

---

## 6. Voz, contenido y precios

- **Idioma:** español (Colombia, natural, trato cercano “tú”) para ES; inglés para EN. Las versiones ES/EN deben tener **paridad de hechos, precios y CTA**.
- **Claridad:** títulos con la búsqueda real (“Cómo obtener la residencia colombiana”, “Visa de Trabajador Colombia 2027”), respuestas directas al inicio, párrafos cortos.
- **Sin promesas de resultado:** la decisión es de la autoridad migratoria. Se habla de “gestionamos”, “preparamos”, “revisamos”, “acompañamos”; nunca “aprobación garantizada”.
- **Precios:**
  - Legacy: precio oficial **único** por visa/tabla de tasas públicas de la landing; sin nombres de planes (Esencial/Protegido/Integral) ni Integral $2.900 en la web; esos solo existen en consulta.
  - Residencia (`/residencia-colombiana/`): solo se muestra la consulta de **$80 USD**; el resto de honorarios legales no se publica en esa landing.
  - Arraigo (`/arraigo-laboral-espana/`): 400 € + IVA y consulta gratuita de 15 min, con tasas oficiales aparte.
  - Nómada digital (`/visa-nomada-digital/`): sin honorarios legales $540/$300; consulta $80.
  - **Regla común:** ningún precio/tasa se cambia sin cambiar la fuente y sin aprobación; no inventar cifras; distinguir honorarios de tasas de gobierno.
- **Año 2027** en title/H1/meta cuando el hecho legal lo justifique (p. ej. arraigo, trabajador); fecha de revisión visible cuando aplique.
- **Hechos legales:** validados con Camila/fuente oficial (BOE, Cancillería, MinTrabajo, etc.) o del brief de Mercados; lo pendiente se registra en `alejo-user-loop/preguntas-camila.md` y no se publica.
- **Enlaces y citas:** no copiar reseñas/fotos de Google sin permiso; no enlazar a competidores; no inventar autorías; se permite enlazar a fuentes oficiales.

---

## 7. Accesibilidad, rendimiento y medición

- **Accesibilidad:** HTML semántico (`header`, `main`, `section`, `footer`), un solo H1 por página, labels asociados, `aria-live` para estados de formulario, foco visible dorado (`3px`, offset 3px), contraste de texto AA, `prefers-reduced-motion: reduce` desactiva animaciones, `skip-link`.
- **Rendimiento:** sin fuentes externas, sin frameworks; imágenes locales optimizadas; JS propio y pequeño; el calendario y GTM son lo único externo.
- **Consent Mode + GTM (obligatorio en toda página):**
  1. `<script src="../consent.js"></script>` en raíz o `../../consent.js` en `/en/...` **antes** de cualquier script de GTM.
  2. Snippet GTM **`GTM-NWVCKXZN`** justo después.
  3. `<noscript>` de GTM justo después de `<body>`.
  - `consent.js` maneja Consent Mode v2 (`denied` por defecto), banner ES/EN y botón “Cookies”; no editarlo por página ni añadir otro banner.
- **SEO técnico:** title y meta únicos; canonical; `hreflang` ES/EN cuando existan ambas versiones; JSON-LD (`LegalService`, `Service`, `FAQPage`, `Article`, `BreadcrumbList` según la página); `sitemap.xml` con `lastmod` al cambiar una URL; las páginas de reserva son `noindex`.
- **Formularios:** `formId` en allowlist de `leadsCapture`; probar en local con correo de prueba identificable; no enviar leads reales de prueba a producción.
- **Verificación:** tras publicar, comprobar HTML/assets/consent.js en vivo con cache-buster; en navegador revisar consentimiento, banner, foco y 0 errores de consola.

---

## 8. Sí / No

| Sí | No |
|---|---|
| Azul marino + dorado como acento; 60-30-10 | Dorado como fondo completo; colores de bandera; neón; glassmorphism |
| Georgia 400 para títulos y números; Arial para cuerpo/UI | Mezclar Cormorant, Montserrat, Lora o fuentes externas |
| Una landing = un producto/objetivo claro | Mezclar varias visas, matrimonio, inversión o doble nacionalidad si el brief lo excluye |
| Formulario corto (nombre, correo, caso, consentimiento) | Pedir datos que no se usan o prometer correos automáticos no implementados |
| Precios y tasas con fuente y fecha | Inventar honorarios, tasas o plazos; prometer aprobación |
| Reseñas enlazadas a Google | Copiar reseñas, nombres o fotos de Google Maps |
| Footer canónico y aviso de no afiliación | Quitar SITAC, aviso legal o enlaces de privacidad |
| HTML/CSS/JS nativo, móvil primero | Frameworks, librerías, widgets, decoración 8-bit o gamificación |
| Editar `styles.css` de la landing nueva o `visa.css` para legacy | Duplicar `<style>` en páginas legacy o meter cambios de una generación en otra |

---

## 9. Cómo se cambia una landing

1. **Brief o pedido:** confirmar producto SOFI (`productId`), idioma, mercado, oferta y hechos validados; si falta producto, no inventar.
2. **Prototipo local** en `cluetrain-mvp1/prototype/...`; probar en navegador (móvil y escritorio).
3. **Aprobación explícita de Alejo** para tocar producción (publicar, reemplazar URL, cambiar precios o claims legales).
4. **Publicar** copiando al repo `abogadosdemigracion` (o al repo de la propiedad); actualizar `sitemap.xml`/`hreflang` si es URL nueva.
5. **Verificar en vivo** con `?v=` / hard refresh y revisar consentimiento, formularios y assets.
6. **Registrar** en la bitácora/ficha correspondiente y en el hub (`alejo-user-loop/projects/abogadosdemigracion.md`).

**Commit + push a `main` = deploy** (GitHub Pages). No publicar sin aprobación.

---

## 10. Fuentes de verdad

- **Marca (Canva/redes):** `Visa-de-Pensionado---Checklist-de-Documentos/docs/marca/brand-tokens.md`.
- **Estilos legacy:** `abogadosdemigracion/visa.css` y reglas de `README.md`.
- **Estilos nuevos:** `styles.css` y `app.js` de cada landing nueva; plantillas en `cluetrain-mvp1/prototype/`.
- **Reglas de publicación, consentimiento y SEO:** `README.md`, `HANDOVER.md`, `landing-development`, `global/03-reglas-de-operacion.md`.
- **Hechos legales y de producto:** briefs de `cluetrain-mvp1/docs/growth/evidencia/` y respuestas de Camila en `alejo-user-loop/preguntas-camila.md`.
