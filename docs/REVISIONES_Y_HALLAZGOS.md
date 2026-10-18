# Revisiones y hallazgos — MarioMillet2b.github.io

Registro de observaciones detectadas durante el trabajo sobre este repositorio.
Los hallazgos abiertos son observaciones para decisión del usuario; no autorizan cambios por sí mismos.

| ID | Estado | Área | Hallazgo y evidencia | Decisión requerida |
|----|--------|------|----------------------|--------------------|
| HALL-20261018-01 | Pendiente de revisión | Perfil profesional | **Hechos observados en la versión previa al cambio:** `index.html` presentaba el titular “Desarrollador Full Stack”, atribuía experiencia vigente a Explorantis y freelance desde 2020, y describía formación en Cibernética (`index.html:492-548`); el CV indicado por el usuario registra experiencia en DESOFT, GoodComex, Jumo Technology, Dynamica y AteneoLab, y Licenciatura en Ciencias de la Computación (`../NewCV/cv_mario_millet_v2_alloydb.html:447-449, 469-534`). El sitio limitaba Odoo a 14–17 (`index.html:507, 512`) y sus tarjetas de proyectos tenían enlaces `#` sin destino (`index.html:565, 576, 587, 598`). El README usaba rutas genéricas de clonación y despliegue, y copyright 2024 (`README.md:46-76`). El repositorio `mcp-odoo` asociado a la cuenta conserva referencias al proyecto upstream `tuanle96/mcp-odoo` y a su autor en `../Proyectos_Mios/Experimentos/mcp-odoo/pyproject.toml:20-34`; el historial local incluye un commit de Mario Millet que modifica `.gitignore` y `src/odoo_mcp/server.py`. **Decisión del usuario (2026-10-18):** mostrar `mcp-odoo` como contribución, sin atribuirse la autoría original. **Hipótesis:** la información anterior del sitio ya no refleja la presentación profesional que el usuario quiere publicar. | Compartir URLs de otros proyectos públicos que se quieran mostrar y confirmar si deben incorporarse al portafolio. |

## Revisión de identidad y posicionamiento del 18 de octubre de 2026

Por solicitud de Mario, se amplió el posicionamiento a arquitectura de software y desarrollo full stack. Odoo se conserva como especialidad, se añadieron identidad MM, versión inglesa y dos CV independientes. Se mantuvieron las fechas del CV y la atribución de mcp-odoo como contribución. No se recuperaron los proyectos, cargos ni estudios inconsistentes de la versión antigua.

## Nueva evidencia de proyectos y rediseño de CV

Mario confirmó Hipersitio como ecosistema desarrollado y desplegado por él, incluidas configuraciones CI/CD, DNS y SSL. Confirmó italian-store como eCommerce de cashmere y Floro Milano como su futura marca. La revisión breve de README y manifiestos confirma Next.js/React/TypeScript/PostgreSQL/Prisma en Hipersitio y Laravel/React/Inertia/Filament/Stripe en italian-store. Los proyectos se muestran como casos, sin asignarles un nuevo empleo ni fechas no facilitadas. Los CV visuales y ATS comparten fuente de contenido.

## Confirmación del nombre Floro Milano

Mario confirmó que Floro Milano es el nombre definitivo de la tienda y pidió eliminar la presentación como marca prevista. Se actualizan la fuente de contenido, los CV visual y ATS, los HTML, las miniaturas, la web bilingüe y el README del perfil. El nombre técnico italian-store permanece solo como referencia histórica del repositorio; las referencias anteriores a una futura marca quedan superadas por esta confirmación. No se afirma una fecha de lanzamiento.
