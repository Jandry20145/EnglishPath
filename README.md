# EnglishPath

[Abrir EnglishPath](https://englishpath-two.vercel.app/)

Academia personal local para practicar inglés con objetivo B1.2. La interfaz está en español y las tareas de práctica están en inglés. El contenido inicial combina preguntas y lecturas originales con los glosarios de las unidades 7–12 compartidos por el usuario.

## Ejecutar en Windows

1. Instala Node.js LTS.
2. Abre PowerShell en esta carpeta.
3. Ejecuta `npm install` una vez, con conexión a internet.
4. Ejecuta `npm run dev` y abre la dirección local que muestre Vite.

Para generar una versión PWA de producción, ejecuta `npm run build` y luego `npm run preview`. Abre el sitio en línea desde `localhost`; el Service Worker almacena la shell, los JS/CSS compilados, el manifiesto y los glosarios en su instalación inicial. Después de que termine la instalación, la interfaz y los datos se pueden usar sin conexión. La primera instalación de dependencias sí requiere internet.

Después de editar contenido, ejecuta `npm run validate` para comprobar los glosarios, módulos, preguntas y recursos precargados de la PWA.

## Persistencia y privacidad

- Dexie.js administra IndexedDB: intentos, cuaderno de errores, borradores, estado de las tarjetas y grabaciones.
- Las preferencias pequeñas (tema y objetivo diario) se guardan en `localStorage`.
- No se envían respuestas ni se crea una cuenta.
- En Ajustes puedes exportar un JSON con el progreso y los audios, o importar un respaldo. Importar reemplaza el contenido actual y exige confirmación.
- Borrar los datos del navegador también borra el progreso. Mantén respaldos fuera del navegador.

## Módulos incluidos

- Grammar Academy: 14 módulos desde A1/A2 hasta B1.2, diez preguntas autocorregibles originales por módulo y desbloqueo secuencial con umbral configurable (70–90%, 80% por defecto).
- Vocabulary Lab: vocabulario de las unidades 7–12, búsqueda, pronunciación del navegador y repetición adaptativa local.
- Reading Lab: lectura B1 original y comprensión con explicación después de cada respuesta.
- Listening Lab: mensaje de práctica leído mediante la síntesis de voz disponible en el sistema; transcripción disponible después de responder/escuchar.
- Writing Studio: tarea original, contador, temporizador, borradores, lista de control y señales locales de gramática.
- Speaking Room: prompt de entrevista, grabación con MediaRecorder, autoevaluación y reproducción/eliminación local.
- Simulacro B1.2 de 45 minutos: gramática, lectura y escucha con corrección automática, más escritura y expresión oral con criterios de autoevaluación. El historial local permite volver a cada intento, comparar destrezas y conservar los criterios de autoevaluación marcados.
- Cuaderno de errores: respuesta, solución, explicación, tema, fecha y recurrencia.

## Modelo de datos

La base IndexedDB `englishpath` está versionada con Dexie en [src/db.ts](src/db.ts). Sus almacenes actuales son `attempts`, `mistakes`, `writings`, `vocabulary` y `recordings`. La exportación convierte los audios a Base64 dentro del JSON; archivos de audio grandes pueden producir respaldos pesados. Mantén la misma versión de la app para importar un respaldo `version: 1`.

El archivo de contenido [public/content/glossaries.json](public/content/glossaries.json) conserva el texto extraído por unidad y el número de páginas de su PDF de origen. El tablero y las puntuaciones solo muestran actividad que se haya realizado en este navegador; al inicio, el progreso es cero.

## Alcance y limitaciones conocidas

- Las seis unidades provienen de los documentos compartidos y se presentan con su orden de unidad; la extracción PDF de algunas viñetas puede variar según la fuente tipográfica.
- A2 EXAMENES.pdf se revisó solo para identificar tipos de actividad. Es un libro Cambridge comercial; no se incorporaron sus preguntas ni soluciones.
- Reading, Listening, Writing y Speaking tienen actividades iniciales, pero no constituyen todavía un curso extenso ni un examen universitario oficial.
- Listening usa las voces instaladas en el navegador/sistema y no garantiza acento, voz o disponibilidad offline uniforme. No se adjuntan audios de terceros.
- Writing muestra recuento de palabras y patrones locales explícitos; no ofrece corrección inteligente ni una calificación oficial.
- Speaking guarda audio local, pero no transcribe ni puntúa pronunciación automáticamente. El micrófono requiere permiso del navegador.
- El simulacro usa materiales de práctica originales. El formato de la evaluación universitaria puede variar.
- El algoritmo de vocabulario es una adaptación sencilla de repetición espaciada con intervalos 1 y 6 días y un factor de facilidad; no es una implementación validada de SM-2.
- La app no incluye por ahora perfiles, estadísticas por habilidad con historial temporal ni temporizador de estudio acumulado.

## Fuentes y licencias consultadas

- [English-all-levels](https://github.com/oskarko/English-all-levels): se revisaron el currículo y el esquema JSON de las lecciones. El repositorio separa código MIT de contenido CC BY 4.0; EnglishPath no redistribuye sus textos ni ejercicios.
- [free-english-learning-tools](https://github.com/shelfom/free-english-learning-tools): se revisaron la arquitectura de herramientas y los patrones de flashcards y retroalimentación. El repositorio separa código MIT de contenido CC BY-NC 4.0; EnglishPath no redistribuye su contenido ni sus recursos.
- Los ejemplos, la lectura, las preguntas y las tareas de esta versión se redactaron para EnglishPath. El material de las unidades 7–12 es el proporcionado por el usuario.
- También se revisaron las cuatro referencias metodológicas del prompt. Test-English organiza práctica por nivel y habilidad, ofrece retroalimentación por respuesta y oculta la transcripción de listening hasta el envío; esas ideas se reflejan en la navegación por laboratorios y la corrección posterior al intento ([inicio](https://test-english.com/), [B1](https://test-english.com/level/b1/)). InglésTotal agrupa preguntas orales por nivel y describe respuestas completas y criterios de comunicación, gramática y vocabulario; EnglishPath utiliza prompts y una autoevaluación original ([Speaking](https://www.inglestotal.com/preguntas-comunes-nivel-de-ingles-seccion-speaking-examen-oral/)). Idiomium describe formatos Cambridge B1 Preliminary para email, article y story; se consulta como referencia Cambridge, no como supuesto sobre el examen universitario ([Writing B1](https://idiomium.es/examenes/ejercicios-de-examen/nivel-b1-pet/ejercicios-de-examen-writing-b1-pet/)). Ninguna pregunta, audio ni solución de esos sitios se incorporó.

EnglishPath no está afiliado a Cambridge University Press & Assessment, Cambridge English ni a la universidad del usuario.
