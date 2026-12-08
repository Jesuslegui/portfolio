# Portafolio profesional — Proyecto final

Aplicación web de portafolio construida con React y Vite para presentar perfiles, proyectos de software, tecnologías, experiencia y formas de contacto. Incluye cinco vistas principales, un panel de detalle de proyectos, un asistente conversacional con Gemini opcional y una interfaz adaptable a distintos tamaños de pantalla.

**Equipo:** Jesús David Leguizamo Velasco y Jackeline Garcia Toro  
**Repositorio público:** https://github.com/Jesuslegui/portfolio  
**Versión:** 2.0.0 (`v2.0.0`)

## Cambios recientes del proyecto final

- Integración del segundo integrante del equipo, Jackeline Garcia Toro.
- Alternador de perfiles JD/JG en la barra de navegación.
- Control de idioma ES/EN. El cambio está implementado en la navegación, la portada y el pie de página; el resto del contenido continúa en español.
- Actualización de la identidad visual del perfil seleccionado.
- Actualización de la documentación de vistas, requerimientos funcionales, arquitectura y ejecución.

## Requisitos

- Node.js compatible con Vite 8.
- npm.
- Una clave de Gemini API es opcional: habilita respuestas del modelo. Sin ella, el chat ofrece respuestas locales de demostración.

## Instalación y ejecución

Clona el repositorio y entra en la carpeta:

```bash
git clone https://github.com/Jesuslegui/portfolio.git
cd portfolio
```

Instala dependencias e inicia el servidor local:

```bash
npm ci
npm run dev
```

Vite muestra en la terminal la dirección local para abrir en el navegador. Para ejecutar las pruebas automatizadas, revisar el código y compilar:

```bash
npm test
npm run lint
npm run build
```

Para previsualizar localmente la compilación de producción, ejecuta `npm run preview` después de `npm run build`.

Las pruebas de interfaz se ejecutan con Vitest y React Testing Library en un entorno DOM simulado.

Para conectar Gemini, crea `.env.local` en la raíz y configura:

```env
VITE_GEMINI_API_KEY=tu_clave_de_gemini
```

Reinicia Vite después de modificar variables de entorno. Las variables `VITE_*` se incluyen en el bundle del navegador: esta integración directa es apropiada para demostración local, pero no se debe publicar una clave privilegiada en una aplicación pública. Para producción, se recomienda consumir Gemini desde un backend propio que proteja la clave y aplique controles de acceso y uso.

## Arquitectura y componentes del sistema

La aplicación es una SPA de React. `src/main.jsx` monta `App` dentro de `StrictMode`; `App.jsx` provee `PortfolioContext` y selecciona una de las cinco vistas según `activeView`. La navegación cambia el estado de React, no la URL.

### Características de las partes del sistema

- **Presentación:** `App.jsx`, `App.css` e `index.css` definen la composición de la aplicación y sus estilos.
- **Navegación y pie de página:** `Navbar.jsx` permite cambiar de vista, seleccionar el perfil JD/JG y cambiar el idioma ES/EN; `Footer.jsx` muestra el integrante activo.
- **Vistas:** componentes separados para perfil, catálogo de proyectos, stack/estudios, contacto/chat y propuesta de valor.
- **Estado compartido:** `PortfolioContext.jsx` expone mediante Context API el perfil, idioma, vista activa, proyectos, proyecto seleccionado e historial de conversación durante la sesión.
- **Datos:** `portfolioData.js` contiene perfiles, catálogo, stack tecnológico, herramientas de IA y trayectoria.
- **Servicio de IA:** `aiService.js` consume Gemini mediante `fetch` cuando está configurada la clave; si no está, usa respuestas de demostración.
- **Detalle de proyecto:** `ProjectSidebar.jsx` muestra información del proyecto seleccionado y una vista previa simulada; no ejecuta el backend de cada proyecto.

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── ProjectSidebar.jsx
├── context/
│   └── PortfolioContext.jsx
├── data/
│   └── portfolioData.js
├── services/
│   └── aiService.js
├── views/
│   ├── HomeBioView.jsx
│   ├── ProjectsView.jsx
│   ├── StackStudiesView.jsx
│   ├── AiChatContactView.jsx
│   └── ValuePropView.jsx
├── App.jsx
├── App.css
└── index.css
```

### Estado y hooks

- **`useContext`** expone el estado compartido mediante `usePortfolio`: vista activa, perfil, idioma, proyectos, proyecto seleccionado e historial del chat, junto con sus acciones.
- **`useState`** administra el estado global del portafolio y los estados locales de filtros, paginación, formulario, carga del chat y carrusel.
- **`useEffect`** inicia la carga asíncrona de proyectos al montar el proveedor.
- **Promesas y `async`/`await`**: el proveedor simula una carga asíncrona de datos con una Promesa; el servicio realiza el `fetch` a Gemini y procesa la respuesta.

## Vistas y requerimientos funcionales

La navegación incluye cinco vistas principales. El detalle se abre como panel desde el catálogo.

1. **Perfil y biografía** (`HomeBioView.jsx`)
   - Presenta avatar, nombre, rol, descripción y tres elementos de perfil.
   - Incluye botones para visitar proyectos y abrir contacto/chat.
   - Muestra el GitHub del perfil activo; Jesús también tiene enlace a LinkedIn.
   - Permite alternar entre Jesús y Jackeline y cambiar el idioma de la navegación, portada y pie de página.
   - **Pendiente para completar dos redes en ambos perfiles:** agregar un enlace de LinkedIn de Jackeline si se requiere el mismo número de enlaces para cada integrante.

2. **Catálogo de proyectos** (`ProjectsView.jsx`)
   - Muestra 15 registros en tarjetas con ID, tecnología principal, título, categoría y descripción breve.
   - Permite filtrar por tecnología y buscar por nombre o categoría; incluye acciones para filtrar y limpiar.
   - Pagina los resultados en grupos de 10 y permite abrir el detalle de un proyecto.
   - El catálogo contiene siete proyectos con repositorio específico y ocho registros complementarios de demostración; no todos representan repositorios independientes.

3. **Detalle de proyecto** (`ProjectSidebar.jsx`)
   - Presenta ocho atributos: ID, título, categoría, tecnología principal, descripción corta, descripción completa, URL del repositorio y aspectos arquitectónicos.
   - Incluye desafíos técnicos y una vista previa simulada de la solución.

4. **Stack y estudios** (`StackStudiesView.jsx`)
   - Presenta seis tarjetas de tecnologías con categoría, icono y descripción.
   - Describe dos herramientas o grupos de herramientas de IA.
   - Muestra una línea de tiempo con tres registros de trayectoria y formación incluidos en los datos del portafolio.

5. **Contacto y asistente IA** (`AiChatContactView.jsx`)
   - Ofrece formulario con campos de nombre, apellidos, correo, teléfono y descripción del proyecto.
   - Valida campos obligatorios, formato del correo, longitud y tipo de caracteres.
   - Incluye chat con historial compartido durante la sesión y estado de carga.
   - Usa Gemini si está configurado; si no, presenta respuestas locales de demostración.

6. **Propuesta de valor** (`ValuePropView.jsx`)
   - Incluye carrusel de tres pilares: arquitectura, seguridad e integración de IA/APIs.
   - Presenta tres fases del proceso: modelado de datos, construcción de API/lógica y despliegue/documentación.
   - Ofrece acceso al contacto.

## AI Engineering

`src/services/aiService.js` integra Gemini mediante `fetch` con `async`/`await`.

- **Prompt Engineering:** envía una instrucción de sistema delimitada al perfil, tecnologías y proyectos del portafolio. Orienta al modelo a responder de forma breve y profesional y a no inventar experiencia.
- **Token Optimization:** conserva como máximo las cuatro entradas más recientes del historial enviado al servicio y limita cada texto a 400 caracteres. Configura `maxOutputTokens: 250` y una temperatura de `0.4`.
- **Historial:** los mensajes se mantienen en `PortfolioContext` durante la sesión actual; no se guardan en una base de datos.
- **Fallback y errores:** sin clave, responde con mensajes locales de demostración; ante un error del servicio, la vista muestra un mensaje de error.

## Tecnologías

React, Vite, JavaScript/JSX, CSS, Context API, Gemini API, C#, PHP/Laravel, Next.js, Python, JavaScript/Node.js y bases de datos relacionales.

## Entrega académica

- **Repositorio:** https://github.com/Jesuslegui/portfolio
- **README:** describe vistas, requerimientos funcionales, componentes del sistema y pasos de ejecución.
- **Presentación PDF:** debe entregarse como archivo aparte siguiendo la agenda del documento de requerimientos de la asignatura; no está incluida en este repositorio en este momento.
