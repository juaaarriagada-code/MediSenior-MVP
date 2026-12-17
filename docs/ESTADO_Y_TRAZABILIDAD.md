# Estado de historias y trazabilidad · MediSenior MVP (actualización para examen final)

Basado en el informe de segunda entrega, sección 5.2 y DoD en sección 6.3. Los identificadores **no se cambian**. Revisión documental: 17 de diciembre de 2026; la fecha de esta actualización no representa la fecha de implementación de las funcionalidades.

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

## Resumen del estado individual de las HU
- **15 HU con funcionalidad implementada y DoD todavía pendiente de cierre:** HU-01 a HU-07, HU-09 a HU-12 y HU-15 a HU-18.
- **2 HU con implementación parcial y sin DoD completa:** HU-08 y HU-14.
- **1 HU no iniciada:** HU-13.
- **RT-01:** avances técnicos y documentación, con pendientes de verificación y operación.

Los estados anteriores no equivalen a aceptación final por el Product Owner. La matriz de arriba conserva los motivos individuales de cada pendiente.

## Decisión de priorización del incremento
Se priorizó la secuencia **acceso → medicamentos → citas → red de apoyo** para demostrar un flujo de valor completo, con dos perfiles y permisos explícitos sobre registros concretos. Las HU-15 a HU-18 se adelantaron por su integración funcional verificable: un adulto mayor decide qué mostrar, el cuidador solo consulta lo permitido y la revocación se refleja en consultas posteriores.

Las HU-08, HU-13 y HU-14 se postergaron o limitaron porque los avisos completos requieren programación fiable en segundo plano, permisos y pruebas de entrega en distintos dispositivos/estados, además de validar criterios temporales y su integración con medicamentos y citas. La implementación parcial de alertas dentro de la app **no sustituye** esos criterios.

## Evidencia de planificación y ciclo del Sprint académico
El informe actualizado del proyecto organiza el incremento en el período **23–26 de noviembre de 2026** como reconstrucción de planificación a partir de artefactos; no se atribuyen reuniones con actas inexistentes. El historial de GitHub respalda cambios de código y documentación el **24 de noviembre** y una corrección de HU-09 el **26 de noviembre**. La asignación individual de responsables debe contrastarse con los registros reales del equipo antes de declararse definitiva.

Etapas: selección y planificación del alcance; construcción de PWA/API; validación de funciones, permisos y citas; corrección HU-09, pruebas y registro de cambios.

## Definición de Terminado (DoD) original
Historia lista únicamente cuando cumple todos sus criterios de aceptación; incluye pruebas positivas y negativas aplicables; no presenta defectos que impidan uso o vulneren permisos; está integrada; ha sido revisada por **una persona distinta** de quien la desarrolla; el PO ha comprobado los criterios; documentación y trazabilidad están actualizadas; y verifica RNF aplicables. No se ha realizado aún revisión externa ni aceptación formal de usuario.

## Evidencias verificables
- `npm test` ejecutado con **5 pruebas de integración de API aprobadas** al preparar la versión inicial.
- Los pasos en `PLAN_DEMO.md` permiten validar manualmente funciones por perfil.
- No se han medido formalmente latencias, disponibilidad, contraste ni tasas de éxito de adultos mayores.
- Repositorio remoto existente: https://github.com/juaaarriagada-code/MediSenior-MVP (rama `master`). Se observaron 7 commits originales; se realizó una edición posterior del README cuya publicación requiere confirmación en GitHub. **La visibilidad pública todavía no está comprobada**.
- Se comprobó manualmente acceso desde un teléfono a la aplicación ejecutada en un computador mediante red local compartida. Esto no equivale a despliegue público, HTTPS ni evaluación formal de accesibilidad.
- En el commit `8f4b170` (26/11/2026) se documentó la corrección de validación de fecha/hora para HU-09.

## Trabajo que falta para llegar al máximo nivel de la pauta
1. Validar tecnología de despliegue HTTPS y persistencia apta para más de un equipo, manteniendo permisos.
2. Implementar recordatorios persistentes HU-08 y citas HU-13 con pruebas en dispositivo/entorno acordado.
3. Completar pruebas automatizadas por historia y controles de acceso directo, revisión cruzada y validación PO.
4. Medir tiempos y accesibilidad de HU-02, HU-03, HU-05, HU-10 con los criterios definidos.
5. Completar la revisión de seguridad de archivos e historial, cambiar la visibilidad del repositorio GitHub a **pública** y comprobar acceso desde una sesión sin autenticar; conservar historial, pruebas y README actualizado.
6. Confirmar responsables y fechas con evidencias del equipo; documentar revisión, resultados, defectos y próximo incremento, sin atribuir actividades a fechas no verificadas.
