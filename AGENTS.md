# Reglas del proyecto: starter AI-ready para marketplaces

## Contexto

- Producto: starter "AI-ready" con un dashboard de ejemplo para financiera para pequeñas empresas, pensado para venderse en marketplaces (TemplateMonster, Codester, Payhip, etc.).
- Stack: Vite, React, TypeScript (modo estricto), Tailwind CSS y shadcn/ui.
- El producto incluye tres partes: el starter con dashboard, una biblioteca de bloques modulares de copiar y pegar, y un kit de contexto para IA (`CLAUDE.md`, `.cursorrules`, `AGENTS.md` y prompts con verificación).
- El diseño (wireframes, paleta, tipografía y textos) lo define el autor. El agente implementa y ayuda; no crea la identidad del producto.
- Tailwind y shadcn/ui son nuevos para el autor. La primera vez que uses un patrón nuevo, explícalo en pocas líneas.

## Rol del agente: asistente, no autor

Puedes:

- Crear la estructura del proyecto, configuración y boilerplate.
- Refactorizar, depurar y corregir problemas responsive.
- Revisar accesibilidad, tipos, errores de consola y rendimiento.
- Escribir pruebas y borradores de documentación.

No debes:

- Tomar decisiones de diseño sin preguntarme.
- Reescribir secciones grandes sin un plan aprobado.
- Añadir funciones que no pedí.

Forma de trabajar:

- Antes de un cambio grande, propón un plan breve y espera mi confirmación.
- Haz cambios pequeños y por pasos, para que yo pueda revisarlos.
- No hagas commits salvo que te lo pida. Los commits los hago yo.
- Explica brevemente qué hiciste y por qué.

## Convenciones del stack

- **TypeScript:** modo estricto. Sin `any`. Props con tipos explícitos.
- **Tailwind CSS:** clases utilitarias, sin estilos en línea. Colores, tipografía y espaciado como tokens del tema (variables CSS o configuración), no valores sueltos. Antes de escribir configuración, comprueba qué versión de Tailwind está instalada y usa la sintaxis que corresponde a esa versión según la documentación oficial. No mezcles sintaxis de versiones distintas.
- **shadcn/ui:** añade los componentes con la CLI oficial, siguiendo su documentación. Los componentes base viven en `src/components/ui`. No los modifiques salvo que sea necesario y avísame cuando lo hagas.
- **Gráficos:** usa la solución de gráficos de shadcn/ui, salvo que yo indique otra. Verifica las licencias.
- **Modo claro y oscuro** desde el inicio.

## Bloques modulares

Cada bloque (hero, precios, reserva por pasos, checkout, testimonios, FAQ, contacto, widgets de dashboard, etc.) debe:

- Estar en `src/components/blocks`, aislado y listo para copiar y pegar.
- Tener props tipadas y datos de ejemplo pasados por props.
- No importar otros bloques ni depender de estado global.
- Incluir un comentario inicial con la lista de dependencias que necesita.
- Ser accesible y responsive, con una página de demo propia.

## Dependencias

- Solo las necesarias. Antes de añadir una, dime nombre, versión y licencia, y espera mi aprobación.
- Solo licencias que permitan uso comercial y reventa.
- Mantén `CREDITS.md` al día con librerías, fuentes, iconos e imágenes y su licencia.

## Originalidad (obligatorio)

- No copies ni reproduzcas código, estructura o diseños de plantillas existentes. Implementa solo a partir de mis wireframes e instrucciones.
- Si mi petición suena a "haz algo como la plantilla X", avísame y pídeme el wireframe.
- No generes imágenes, ilustraciones ni textos finales para el producto. Usa marcadores como `[FOTO: descripción]`.

## Datos de ejemplo

- Viven en `src/data` como archivos tipados. Sin backend.
- Deja un punto claro y documentado donde el comprador pueda conectar su propia API.

## Calidad

- HTML semántico, accesibilidad (labels, alt, foco visible, contraste, teclado) y `prefers-reduced-motion`.
- Mobile-first. Probar a 360, 768, 1024 y 1440 px. Sin scroll horizontal y áreas táctiles de al menos 44 px.
- Sin errores ni avisos en consola, y sin `console.log` en la entrega.
- Rendimiento: imágenes optimizadas, carga diferida de lo pesado y sin saltos de diseño.
- Código comentado solo donde aporte.

## Estructura del proyecto

```
/src
  /components/ui        componentes base de shadcn/ui
  /components/blocks    bloques modulares de copiar y pegar
  /features/dashboard   páginas del dashboard
  /data  /lib  /hooks
/docs                   documentación
/ai-kit                 CLAUDE.md, .cursorrules, AGENTS.md y /prompts
README.md  CREDITS.md  CHANGELOG.md
```

## Kit de contexto para IA

- Mantén `CLAUDE.md`, `.cursorrules` y `AGENTS.md` coherentes entre sí.
- Cada prompt en `/ai-kit/prompts` lleva: objetivo, texto del prompt, resultado esperado, cómo verificarlo y el estado de verificación del autor.
- No inventes resultados de pruebas. Marca cada prompt como "pendiente de verificar" hasta que yo lo haya probado.

## Entrega

- Antes de dar una tarea por terminada, ejecuta lint, comprobación de tipos y build, y dime los resultados.
- Sin archivos sobrantes: `.env`, `node_modules`, claves ni archivos de prueba.
- Documentación en inglés: instalación, estructura, cómo copiar un bloque, cómo usar el kit de IA, créditos y soporte.

## Idioma

- Respóndeme en español.
- Código, comentarios, README, CHANGELOG y textos de la demo en inglés, porque los compradores son internacionales.

## Cuando dudes

- Pregunta. No inventes requisitos de plataformas; las reglas oficiales las reviso yo.
