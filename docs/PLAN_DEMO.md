# Guion de demostración propuesto (a adaptar al tiempo oficial)

**Juan — visión, alcance y planificación.** Explica que MediSenior prioriza autonomía, recordatorios y acompañamiento autorizado. Señala que el MVP implementa parcialmente las HU existentes y muestra su relación con el backlog. Evita prometer que todas las DoD están cumplidas.

**Loreto — demostración adulto mayor.** Inicia como Elena; muestra navegación, alta y consulta de medicamento, corrección de horario, alta de cita y gestión de la red de apoyo. Explica un criterio positivo y uno negativo de HU-03 o HU-09.

**Néstor — demostración cuidador y evidencias.** Ingresa como Ana para demostrar acceso mínimo, vuelve a Elena para revocar, luego revisa como Ana. Ejecuta `npm test` y muestra `git log --oneline` y README. Si un integrante no asiste, redistribuir la demostración sin atribuirle participación inexistente.

**Cierre conjunto.** Resultado: aplicación local funcional con dos perfiles, pruebas API. Limitaciones: HTTPS, notificaciones en segundo plano, pruebas de accesibilidad y DoD/PO pendientes. Próximos pasos: completar esas brechas, publicar repositorio y realizar piloto real con consentimiento.

## Lista de comprobación antes de exponer
- [ ] Node.js instalado y servidor ejecutándose
- [ ] Las dos cuentas de prueba ingresan
- [ ] Hay datos ficticios preparados
- [ ] Agregar cuidador no entrega permisos por defecto
- [ ] Cuidador solo ve los registros marcados
- [ ] Revocación surte efecto tras actualizar
- [ ] `npm test` sin fallos
- [ ] GitHub remoto real y enlace en PPT e informe
- [ ] Revisión de integrantes y PO documentada
- [ ] Requisitos faltantes explicados sin presentarlos como realizados
