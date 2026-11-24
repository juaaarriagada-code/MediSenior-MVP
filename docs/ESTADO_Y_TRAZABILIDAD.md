# Estado de historias y trazabilidad · MediSenior MVP (versión inicial)

Basado en el informe de segunda entrega, sección 5.2 y DoD en sección 6.3. Los identificadores **no se cambian**.

| Historia | Implementación actual | Evidencia automatizada | DoD final |
|---|---|---|---|
| HU-01 Acceso autenticado | Login/logout y denegación del servidor. PBKDF2 con sal; HTTP local sin TLS. | Credenciales erróneas, logout, acceso directo denegado | **Pendiente:** CA-01-3 canal cifrado, revisión externa |
| HU-02 Navegación | Inicio con accesos a medicamentos, citas, avisos y red de apoyo; CSS adaptable. | Pendiente prueba visual, tiempos y accesibilidad | **Pendiente** |
| HU-03 Registrar medicamento | Crear con nombre, dosis y horario. | Casos exitosos y fallidos de validación | **Pendiente:** tiempos y revisión humana |
| HU-04 Horarios | Agregar/modificar uno o más horarios; rechazar duplicados. | Pruebas de horarios | **Pendiente:** integración y validación de avisos |
| HU-05 Consulta medicamento | Lista por cuenta; estado vacío; cambios reflejados. | Prueba de listado y edición | **Pendiente:** tiempos y revisión humana |
| HU-06 Modificar medicamento | Edición de nombre, dosis y horarios | Prueba de edición | **Pendiente:** validación avisos |
| HU-07 Eliminar medicamento | Confirmación, baja y retirada de permisos | Prueba de borrado; control de rol | **Pendiente:** cancelación integral de alertas |
| HU-08 Recordatorio medicamento | Aviso **en aplicación abierta** al consultar avisos si coincide HH:MM. | Sin prueba de entrega temporizada | **No cumple CA-08-2/3** |
| HU-09 Registrar cita | Crear fecha/hora/descripción; evita duplicado exacto | Validación y duplicado | **Pendiente:** revisión y métricas |
| HU-10 Consultar citas | Lista cronológica y estado vacío | Prueba de orden | **Pendiente:** métricas |
| HU-11 Modificar cita | Edición de datos | Prueba de edición | **Pendiente:** CA-11-3 al no integrar HU-13 |
| HU-12 Eliminar cita | Confirmación y baja | Prueba de borrado | **Pendiente:** avisos de HU-13 |
| HU-13 Avisos cita | No desarrollado | No | **No iniciado** |
| HU-14 Consultar notificaciones | Lista de alertas generadas de medicamentos; no integra citas | Sin prueba de interfaz | **Parcial** |
| HU-15 Red de apoyo | Agregar cuidador real de demo, sin permisos iniciales; baja | Pruebas de permisos y baja | **Pendiente:** revisión humana |
| HU-16 Selección de datos | Casillas por registro para cada cuidador, explícitas | Pruebas de selección y denegación | **Pendiente:** revisión humana |
| HU-17 Consulta autorizada | Perfil cuidador de solo lectura, filtrado del servidor | Prueba de filtro y rechazo de escrituras | **Pendiente:** prueba de acceso directo a ID y revisión |
| HU-18 Revocar | Desmarcar permisos o eliminar cuidador, efecto inmediato en nuevas consultas | Prueba de revocación | **Pendiente:** revisión y CA-18-3 si aplica |
| RT-01 Calidad y operación | Pruebas API y documentación, sin despliegue seguro ni RNF integrales | npm test | **Pendiente** |

## Definición de Terminado (DoD) original
Historia lista únicamente cuando cumple todos sus criterios de aceptación; incluye pruebas positivas y negativas aplicables; no presenta defectos que impidan uso o vulneren permisos; está integrada; ha sido revisada por **una persona distinta** de quien la desarrolla; el PO ha comprobado los criterios; documentación y trazabilidad están actualizadas; y verifica RNF aplicables. No se ha realizado aún revisión externa ni aceptación formal de usuario.

## Evidencias verificables
- `npm test` ejecutado con **5 pruebas de integración de API aprobadas** al preparar la versión inicial.
- Los pasos en `PLAN_DEMO.md` permiten validar manualmente funciones por perfil.
- No se han medido formalmente latencias, disponibilidad, contraste ni tasas de éxito de adultos mayores.
- No se ha desplegado un backend en internet ni se ha publicado un repositorio remoto.

## Trabajo que falta para llegar al máximo nivel de la pauta
1. Validar tecnología de despliegue HTTPS y persistencia apta para más de un equipo, manteniendo permisos.
2. Implementar recordatorios persistentes HU-08 y citas HU-13 con pruebas en dispositivo/entorno acordado.
3. Completar pruebas automatizadas por historia y controles de acceso directo, revisión cruzada y validación PO.
4. Medir tiempos y accesibilidad de HU-02, HU-03, HU-05, HU-10 con los criterios definidos.
5. Publicar en GitHub; conservar historial frecuente, demostrar pruebas y README.
6. Documentar con fechas reales la revisión, resultados, defectos, responsables y próximo incremento.
