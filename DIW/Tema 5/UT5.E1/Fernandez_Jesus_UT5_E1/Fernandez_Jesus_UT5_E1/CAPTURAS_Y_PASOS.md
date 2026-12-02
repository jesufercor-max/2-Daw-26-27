# UT5.E1 – Capturas y pasos pendientes

## Importante
Este paquete prepara el proyecto inicial, la copia corregida y los registros. No contiene capturas inventadas ni un WordPress exportado: esas evidencias requieren que ejecutes las comprobaciones en tu equipo y personalices el CMS en Playground.

## Software que debes descargar
- **LibreOffice** (si no lo tienes): abrir/editar CSV y exportar el informe a PDF. https://www.libreoffice.org/download/download/
- **Visual Studio Code** (recomendado, no obligatorio): editar HTML/CSS/JS. https://code.visualstudio.com/
- **Firefox**: será el único navegador necesario para las pruebas. No necesitas instalar otro navegador.
- **Conexión a Internet** para WordPress Playground y WebAIM.
- No descargues WordPress, XAMPP, Node, npm ni instales nada por terminal. Los recursos indican que no se requiere.

## Capturas que debes realizar
Guárdalas en las carpetas indicadas. En Ubuntu puedes usar Impr Pant o la herramienta Captura de pantalla.

### Auditoría inicial (`evidencias/01_auditoria_inicial/`)
1. `01_inicio_original.png`: abrir `web_inicial/index.html` en Firefox.
2. `02_talleres_original.png`: abrir `web_inicial/talleres.html`.
3. `03_inscripcion_original.png`: abrir `web_inicial/inscripcion.html`.
4. `04_revisor_inicio.png`: abrir `recursos_herramientas/revisor_html.html`, seleccionar `web_inicial/index.html`.
5. `05_revisor_talleres.png`: repetir con `talleres.html`.
6. `06_revisor_inscripcion.png`: repetir con `inscripcion.html`.
Guarda también los tres informes de texto descargados por el revisor.

### Contraste (`evidencias/02_contrastes/`)
7. `07_contraste_local_texto.png`: herramienta `recursos_herramientas/contraste.html`, texto #AAAAAA y fondo #FFFFFF.
8. `08_contraste_local_enlaces.png`: texto #155C4A y fondo #FFFFFF.
9. `09_webaim_texto.png`: https://webaim.org/resources/contrastchecker/ con #AAAAAA sobre #FFFFFF.
10. `10_webaim_enlaces.png`: misma herramienta con #155C4A sobre #FFFFFF.
Registra el ratio real que muestre WebAIM en `registros/02_contraste_externo.csv`. Contraste AA para texto normal: 4,5:1.

### Correcciones (`evidencias/03_correcciones/`)
11. `11_inicio_corregido.png`: `web_trabajo/index.html` en Firefox.
12. `12_talleres_corregido.png`: `web_trabajo/talleres.html`.
13. `13_formulario_corregido.png`: `web_trabajo/inscripcion.html`.
14. `14_foco_visible.png`: navegar con TAB y mostrar el foco en un enlace o campo.
15. `15_contraste_final.png`: WebAIM con el nuevo texto #1C3440 sobre #FFFFFF y resultado.

### Pruebas manuales (`evidencias/04_pruebas_manuales/`)
16. `16_teclado.png`: recorrer enlaces y formulario solo con TAB, SHIFT+TAB, ENTER y ESPACIO.
17. `17_zoom_200.png`: navegador al 200 %, comprobar que no se pierde contenido.
18. `18_movil_320.png`: Firefox modo adaptable (Ctrl+Shift+M), ancho 320 CSS px.
19. No se exige una segunda prueba en otro navegador. Realiza las comprobaciones en Firefox y anota esa limitación en la matriz de entornos.
19. `20_formulario.png`: intentar envío vacío, correo inválido y datos ficticios válidos; el mensaje de éxito es una simulación.

### Informes automáticos (`evidencias/05_informes_automaticos/`)
21. `21_revisor_inicio_final.png`: revisor con `web_trabajo/index.html`.
22. `22_revisor_talleres_final.png`: revisor con `web_trabajo/talleres.html`.
23. `23_revisor_inscripcion_final.png`: revisor con `web_trabajo/inscripcion.html`.
Guarda también los tres informes TXT.

### CMS (`evidencias/06_cms/`)
24. `24_cms_inicio.png`: WordPress Playground, página Inicio personalizada.
25. `25_cms_talleres.png`: página Talleres.
26. `26_cms_contacto.png`: página Contacto.
27. `27_cms_editor.png`: editor o panel de administración mostrando personalización.
28. `28_cms_exportacion.png`: menú Export y descarga ZIP.
29. `29_cms_restauracion.png`: crear sitio nuevo, Import ZIP y verificar las páginas.
Para ello abre `cms_pendiente/recursos_cms/INICIAR_CMS.html` con conexión. Exporta mediante Export > Download as .zip. Después prueba New > Import zip. Coloca el ZIP exportado en la carpeta principal y nómbralo `CMS_Fernandez_Jesus.zip`.

### SEO (`evidencias/07_seo/`)
30. `30_seo_inicio.png`, `31_seo_talleres.png`, `32_seo_inscripcion.png`: capturas del código HTML mostrando title, description y h1, o la pestaña con el título y el código fuente.

## Dos mejoras para transferir a tu proyecto
Crea dentro de `transferencia_proyecto/` un `README.md` que indique:
1. Aplicar labels asociados, validación y mensajes de estado accesibles a los formularios.
2. Revisar contraste, foco visible y diseño adaptable a 320 CSS px/zoom 200 %.
Indica en qué páginas/archivos de tu proyecto real las aplicarías. No afirmes que ya están implementadas si todavía son propuestas.

## Registros
Los CSV se abren con LibreOffice Calc. Importa con codificación UTF-8 y separador punto y coma. Hay datos iniciales de ejemplo para orientar la auditoría; revisa y completa cada resultado con las pruebas reales. No declares una prueba superada sin ejecutarla.
