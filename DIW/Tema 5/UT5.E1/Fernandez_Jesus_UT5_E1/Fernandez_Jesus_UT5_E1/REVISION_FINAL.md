# Revisión de la entrega UT5.E1

## Valoración orientativa
**Nota estimada: 6,5/10.** Esta no es una calificación oficial: el ZIP recibido no incluye la rúbrica con sus porcentajes. La valoración se basa en los apartados y evidencias de la práctica.

## Puntos fuertes
- Se incluyen la versión inicial y la versión de trabajo corregida.
- Hay 10 incidencias iniciales documentadas.
- Se incluyen seis informes TXT: auditoría automática inicial y final de las tres páginas.
- Los informes finales detectan `lang`, `title`, `main`, `alt`, `label` y `meta description` en las páginas corregidas.
- Se aportan capturas de las tres páginas originales y corregidas, contraste inicial, pruebas manuales y SEO.
- Se incluye un ZIP de WordPress Playground. Su base de datos contiene las páginas publicadas Inicio, Talleres y Contacto.
- La documentación evita afirmar que existe certificación WCAG AA o indexación real.

## Aspectos que impiden considerar la entrega cerrada
1. Falta `15_contraste_final.png`: no hay evidencia WebAIM del texto corregido.
2. La matriz de entornos ahora recoge las pruebas y sus límites, pero faltan datos exactos de versión de Firefox y anchuras/observaciones verificadas.
3. La captura `29_cms_restauracion.png` no demuestra con claridad que la importación haya terminado y que las páginas estén disponibles tras restaurar.
4. La versión exacta de WordPress Playground no está registrada.
5. `transferencia_proyecto/README.md` contiene dos propuestas generales, pero no identifica las vistas/archivos concretos del proyecto real donde se aplicarían.
6. La matriz WCAG indica el estado inicial de varios criterios; debe distinguirse del resultado tras las correcciones y no marcar cumplimiento AA global.
7. Las capturas se han reorganizado por apartado, pero revisa que cada imagen sea legible y que no tape información relevante.

## Correcciones aplicadas a este paquete
- Reorganizadas las capturas del CMS y SEO en `evidencias/06_cms/` y `evidencias/07_seo/`.
- Actualizados los CSV de auditoría, contraste, entorno, mejoras, CMS y SEO para que enlacen con las evidencias disponibles y no declaren pruebas no demostradas.
- Mantenido el ZIP exportado de WordPress sin alterarlo.
- Actualizado el informe PDF con resultados, límites y pendientes reales.

## Antes de subir
Completa, como mínimo, la captura del contraste final y una evidencia concluyente de restauración del CMS. Si no puedes repetir la restauración, deja expresamente indicado que la exportación sí se ha realizado pero la restauración no ha quedado verificada.
