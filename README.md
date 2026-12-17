# MediSenior · MVP académico (PWA)

Proyecto de Ingeniería de Requisitos RQY1101, Duoc UC. **Versión demostrativa con datos ficticios.** La aplicación organiza medicamentos y citas y permite compartir registros específicos con un cuidador autorizado. No da diagnósticos ni tratamientos.

## Requisitos
- Windows, macOS o Linux.
- **Node.js 20 o superior** (`node -v`).
- Navegador moderno (Chrome, Edge, Firefox). No requiere `npm install` ni conexión a internet para instalar paquetes.

## Instalación y ejecución

1. Descarga o descomprime el proyecto.
2. Abre una terminal en la carpeta `MediSenior_MVP`.
3. Ejecuta `npm start` (equivale a `node server.js`).
4. Abre **http://127.0.0.1:3000** desde un navegador en el **mismo computador**.
5. Para detener: `Ctrl+C` en la terminal.

En Windows puedes hacer doble clic en `INICIAR_WINDOWS.bat`, siempre que Node.js esté instalado. Por seguridad el servidor escucha solo en `127.0.0.1` (no está abierto a otros equipos).

### Usuarios ficticios para la demostración
| Perfil | Correo | Contraseña |
|---|---|---|
| Adulto mayor | `elena@demo.cl` | `Medi2026!` |
| Cuidador | `ana@demo.cl` | `Medi2026!` |

**No utilices datos clínicos reales.** Ambas cuentas son cuentas de prueba preconfiguradas; no hay registro público de cuentas en esta entrega.

## Qué hacer durante la demo
1. Entrar como **Elena**. Abrir **Medicamentos** y agregar uno ficticio, por ejemplo *Medicamento de prueba*, dosis *1 unidad de ejemplo*, horario 08:00. Consultar y editar horarios.
2. Entrar en **Citas médicas** y registrar un control ficticio. Mostrar el orden de las fechas.
3. Abrir **Red de apoyo** y agregar `ana@demo.cl`. Antes de compartir, la persona tiene **cero registros autorizados**.
4. Abrir **Seleccionar permisos**, elegir solo el medicamento o cita que quieras compartir y guardar.
5. Cerrar sesión y entrar como **Ana**. Revisar que solo aparezca lo autorizado y que no existan controles de edición.
6. Volver a entrar como Elena, desmarcar la autorización y guardar. Entrar como Ana y pulsar **Actualizar**: el registro deja de aparecer.
7. Mostrar `npm test`, el historial de commits y el README.

## Pruebas automatizadas
Ejecuta `npm test`. Se incluyen pruebas para autenticación, validación de medicamentos, horarios duplicados, altas/ediciones/bajas, citas duplicadas, orden de citas, permisos por registro, acceso restringido del cuidador y revocación de acceso. Estas son **pruebas de API**, no sustituyen la revisión visual ni mediciones de accesibilidad/rendimiento.

## Estructura
```
MediSenior_MVP/
  server.js                  Servidor HTTP + reglas de negocio y sesiones
  public/index.html          Página principal
  public/styles.css          Diseño responsive y controles grandes
  public/app.js              Vistas y acciones de usuario
  public/service-worker.js   Caché de interfaz (NO caché de datos personales)
  public/manifest.webmanifest Metadatos de PWA
  public/icon.svg            Icono
  tests/api.test.js          Pruebas automatizadas Node Test Runner
  docs/ESTADO_Y_TRAZABILIDAD.md
  docs/GUIA_PASO_A_PASO.md
  docs/PLAN_DEMO.md
  data.json                  Se crea al iniciar, IGNORADO POR GIT
```

## Seguridad y límites (leer antes de presentar)
- Es una **demo académica local**, no un producto listo para desplegar o tratar datos médicos reales.
- Contraseñas de prueba almacenadas mediante **PBKDF2 con sal**, no en texto plano. Sesiones almacenadas temporalmente en memoria del servidor; al reiniciar se invalidan.
- El servidor aplica autorización en cada solicitud y niega las operaciones de escritura del perfil cuidador.
- **No incluye HTTPS**, despliegue público, recuperación de cuentas, monitoreo ni auditoría de seguridad. La CA-01-3 requiere un canal cifrado y por tanto está **pendiente**. El uso de HTTP está limitado a localhost.
- El archivo `data.json` es un almacén de demostración, no una base de datos apta para producción. No se sube a GitHub (ver `.gitignore`).
- La PWA almacena en caché archivos de interfaz, **no** las solicitudes API. Las funcionalidades con datos requieren servidor activo.
- **HU-08** solo genera avisos de medicamentos dentro de la aplicación cuando se consulta la sección a la hora coincidente. No se garantiza entrega en segundo plano ni tolerancia máxima de 1 minuto. **HU-13** (avisos de citas) está pendiente. No afirmar DoD completo para estas historias.
- Los umbrales de respuesta, accesibilidad y otras RNF necesitan validación formal con entorno acordado y evidencias.

## Repositorio GitHub

El código fuente de MediSenior está alojado en:

https://github.com/juaaarriagada-code/MediSenior-MVP

**Rama principal:** `master`.

El historial registra siete commits iniciales relacionados con la interfaz PWA, autenticación, medicamentos, citas, red de apoyo, documentación y corrección de errores.

El repositorio contiene el código fuente, las instrucciones de ejecución y las pruebas automatizadas.

Para validar el proyecto:
1. Descargar el repositorio mediante **Code > Download ZIP**.
2. Descomprimir el archivo y abrir una terminal en la carpeta del proyecto.
3. Ejecutar `npm test` para verificar las pruebas automatizadas.
4. Ejecutar `npm start` e ingresar a `http://127.0.0.1:3000`.
5. Utilizar las cuentas ficticias indicadas anteriormente.

**Publicación:** la visibilidad pública está pendiente de verificación y revisión de seguridad. No debe declararse pública hasta comprobar el acceso sin iniciar sesión.

**Protección de datos:** `data.json` está excluido del repositorio mediante `.gitignore`. No utilizar información médica real.

## Trazabilidad
Consulta `docs/ESTADO_Y_TRAZABILIDAD.md`. No declarar una historia como terminada únicamente por tener código. La DoD exige criterios, pruebas positivas/negativas, revisión por otra persona, validación por PO e integración/documentación.
