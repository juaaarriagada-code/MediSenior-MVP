# Guía de aprendizaje: del archivo a la demostración

## Etapa 1. Preparar el equipo
Instala Node.js 20+ (desde la página oficial de Node.js). Comprueba en PowerShell o Terminal con `node -v` y `npm -v`. No necesitas Android Studio ni SDK de Android.

## Etapa 2. Descomprimir
Descomprime el ZIP, abre la carpeta `MediSenior_MVP`. `server.js` recibe y valida las acciones; `public/` contiene la pantalla que ve el usuario. `tests/` comprueba que las reglas funcionan.

## Etapa 3. Iniciar la aplicación
En Windows: clic en la barra de dirección de la carpeta, escribe `cmd` y pulsa Enter. Ejecuta `npm start`. Verás `MediSenior ejecutándose en http://127.0.0.1:3000`. Copia esa dirección en Chrome o Edge. Deja la ventana de comandos abierta.

## Etapa 4. Comprender los perfiles
Elena es **adulto mayor** y puede agregar y editar sus propios registros, además de compartirlos. Ana es **cuidador**: no edita nada; ve solo los registros que Elena autorizó. La aplicación comprueba esos permisos en el servidor (no solo oculta botones).

## Etapa 5. Practicar una historia de usuario
HU-03: inicia como Elena → Medicamentos → Agregar medicamento → completar nombre, dosis, horario → Guardar. Resultado esperado: el nuevo medicamento aparece en el listado. Prueba negativa: horario duplicado; el servidor lo rechaza y el formulario conserva lo ingresado.

## Etapa 6. Practicar autorización/revocación
Agrega `ana@demo.cl` desde Red de apoyo. La conexión empieza sin permisos. Selecciona un medicamento y confirma. Ingresa como Ana y verifica que solo vea ese medicamento. Desmarca luego el medicamento desde Elena: la siguiente consulta de Ana no lo debe mostrar.

## Etapa 7. Ejecutar pruebas
En otra terminal en la carpeta escribe `npm test`. Busca `pass 5`, `fail 0`. Los nombres de las pruebas identifican historias y verificaciones. Si aparece un error, guarda el mensaje y no afirmes DoD aprobado.

## Etapa 8. Repositorio
Git registra versiones del código. `git log --oneline` muestra los commits; `git status` comprueba cambios. Crea tu repositorio GitHub privado y enlázalo, siguiendo el README. Un commit no sustituye una prueba; ambos aportan evidencia.

## Etapa 9. Documentar y exponer
En el informe incluye objetivo, alcance, historias seleccionadas, ciclo Planificar → Construir → Probar → Revisar → Enviar, resultados de prueba, brechas DoD y próximos pasos. No inventes fechas, pruebas de usuario ni enlaces. Presenta la aplicación en vivo: el PPT solo guía la conversación.

## Etapa 10. Antes de la evaluación
Reinicia el servidor, verifica que las dos cuentas funcionen, ejecuta `npm test`, revisa los datos ficticios, comprueba la red y el proyector y prepara una presentación alterna en caso de un fallo de internet (en un solo computador no hace falta internet para el servidor local).

**PWA:** existe manifiesto e interfaz adaptable. La instalación como app desde el navegador depende de compatibilidad y de ejecutar en contexto seguro (`localhost` es válido). El servidor de la demo es local, por eso todavía no se comparte directamente con teléfonos ajenos.
