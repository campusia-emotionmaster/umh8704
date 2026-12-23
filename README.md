# umh8704 · Principios de formulación

Laboratorios interactivos de **Principios de formulación** (UMH 8704, obligatoria, 6 ECTS, impartida en inglés), Máster Erasmus Mundus EMOTION en Ciencias en Salud y Cuidado de la Piel. Aplicación web de un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-emotionmaster.github.io/umh8704/

**Idiomas:** inglés (por defecto), español y portugués; selector en la barra superior (o `?lang=es` / `?lang=pt`). Un laboratorio concreto se abre con `?lab=<id>` (id: `hlb`, `lote`, `ph`, `stokes`, `reologia` o `solar`).

> *English summary.* Six interactive labs supporting Principles of formulation (HLB of an emulsifier blend; from formula to batch with percentages, q.s. water, dilutions and ppm; pH, buffers and preservatives; emulsion stability with Stokes' law; rheology with the power law; sun protection factor). Each follows predict → experiment → explain → practise. All data are simulated; challenges are generated and marked by code; each simulator offers the equivalent R code. Optional Socratic AI tutor with the student's own key. Teaching content beyond the official sources is a proposal pending review by the teaching staff. The app does not replace the laboratory practicals, does not assess the preparation of any formulation and does not prepare the exam.

## Qué hace

Cada laboratorio sigue el ciclo: **predice** (pre-test, el simulador queda bloqueado hasta entonces) → **experimenta** → **explica** (el código señala conceptos clave, sin nota) → **practica** (retos nuevos generados por código con semilla, solución calculada y feedback inmediato).

| Laboratorio | Qué se hace | Qué calcula o comprueba el código |
|---|---|---|
| HLB | Elegir la proporción de dos emulsionantes | HLB de la mezcla, proporción que iguala el requerido, gramos y HLB del otro componente |
| Lote | Pasar de los porcentajes a los gramos | Masa por porcentaje, agua c.s.p., disolución madre (C₁V₁ = C₂V₂) y ppm |
| pH | Entender un tampón y un conservante ácido | Henderson–Hasselbalch, relación base/ácido, porcentaje no ionizado y pH máximo |
| Estabilidad | Estimar el cremado de una emulsión | Velocidad de Stokes, tiempo en subir, viscosidad mínima y factor combinado |
| Reología | Describir un gel o una crema pseudoplástico | Viscosidad aparente, índice de flujo, razón de viscosidades y esfuerzo de cizalla |
| Solar | Interpretar el SPF | Porcentaje que pasa y bloqueado, minutos teóricos y gramos a 2 mg/cm² |

Además: ruta adaptativa explicable (BKT con olvido, semivida de 14 días), repaso espaciado e intercalado (cajas de Leitner), progreso con ganancia normalizada de Hake, panel del profesorado (`labs.json` validado y análisis de registros anónimos), ejemplo de demostración, y **código en R equivalente y datos en CSV** en los simuladores numéricos.

## Contenido y revisión

El resultado de aprendizaje de la ficha UMH (RA 3) y los objetivos, los resultados esperados y la evaluación del programa de la Università del Piemonte Orientale (FA0530, en inglés) son los **literales de las fuentes** (las traducciones son del equipo) (asignatura 8704, validada el sin validar (ficha UMH «validada N»; programa UPO 2026/27)). **Los temas del programa, los textos, los retos, las pistas y los parámetros de los modelos son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla. Los datos de los ejemplos son **simulados**.

### Qué cubre y qué no

- **Cubre** de forma parcial el resultado de aprendizaje de la ficha UMH (identificar, diseñar y formular productos para la salud y el cuidado de la piel) y los objetivos del programa UPO (principios de formulación y propiedades fisicoquímicas de los excipientes), solo en su parte de cálculo y razonamiento que se puede practicar sin un caso real.
- **No cubre** la elección de excipientes concretos, las técnicas de fabricación de las formas tópicas, los productos decorativos ni los de cuidado del cabello, la estabilidad microbiológica, la normativa ni los ensayos, y **no sustituye las prácticas de laboratorio** (asistencia obligatoria), **no evalúa la preparación de ninguna formulación y no prepara el examen**, que combina preguntas de opción múltiple y el desempeño en las prácticas; cada estudiante los prepara con los libros (Aulton; Barel et al.; Baki et al.) y las clases.
- **No hay** datos de productos reales: los ejemplos son ficticios. El HLB de Griffin, el HLB requerido, Henderson–Hasselbalch, la ley de Stokes, la ley de la potencia y el SPF son **modelos docentes u orientaciones**: no sustituyen un ensayo experimental ni el criterio del profesorado, y la app no da consejo dermatológico.
- **Aviso sobre las fuentes:** la ficha UMH solo contiene un resultado de aprendizaje (RA 3), sin objetivos, unidades, horas ni evaluación, y figura como no validada; además, su descripción (en español y en inglés) es una copia de la de la ficha 8703 (proteínas y modelado molecular) y no describe esta asignatura, por lo que no se usa aquí; el programa UPO está en inglés.

## Cómo se usa la IA

Opcional. Sin clave hay pistas graduadas. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, *Scientific Reports* 15:17458, doi:10.1038/s41598-025-97652-6). Recibe la solución resuelta para orientarse y el código elimina de su respuesta las frases que la revelen. El tutor no da por válida ninguna decisión real.

## Privacidad

Todo se guarda solo en el navegador. Solo con el tutor sale hacia el proveedor el reto, su solución y lo que escribe el estudiante, con correos, teléfonos e identificadores enmascarados (no los nombres propios) y tras un aviso con muestra del envío. El registro para investigación se exporta solo si el estudiante lo decide (seudónimo aleatorio, sin hora exacta, sin textos salvo que lo marque) con diccionario de datos.

## Límites

- Modelos docentes simplificados con datos simulados: sirven para razonar y practicar el cálculo, no para formular, fabricar ni evaluar un producto real.
- La ley de Stokes supone gotas esféricas, diluidas y sin interacción; la ley de la potencia describe solo un intervalo de velocidades de cizalla; el SPF se determina con 2 mg/cm² y los minutos teóricos son un máximo, no una garantía; el pH adecuado de un producto también depende de la compatibilidad con la piel.
- La detección de conceptos busca palabras y sinónimos; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- Estado de las pruebas: la lógica (HLB de una mezcla, escalado de lotes y diluciones, Henderson–Hasselbalch, ley de Stokes, ley de la potencia, SPF, generación y corrección de retos, dominio, agregación y validación de `labs.json`) está probada en Node; la interfaz se ha comprobado en el navegador. No se ha probado con clave de IA real ni con estudiantes.

## Referencias principales

Lambers et al. (2006) doi:10.1111/j.1467-2494.2006.00344.x · McClements (2007) doi:10.1080/10408390701289292 · Aulton; Barel et al.; Baki et al. (libros del programa UPO) · ISO 24444 (norma, sin DOI) · Kestin et al. (2025) doi:10.1038/s41598-025-97652-6 · Roediger y Karpicke (2006) · Cepeda et al. (2006) · Dunlosky et al. (2013) · Corbett y Anderson (1995) · Hake (1998).

## Investigación

La app produce datos y análisis descriptivo; **no** produce por sí sola evidencia publicable. Para publicar hacen falta la aprobación del Órgano Evaluador de Proyectos (OEP) de la UMH, el consentimiento informado, el RGPD y, idealmente, un diseño prerregistrado en OSF con grupo de comparación.

## Adoptarla en otra universidad o asignatura

Cambiar `src/curriculum.js` y `src/labs.js`, traducir en `src/i18n.js`, montar con `python3 build.py` y comprobar con `node tests/nucleo_test.cjs` y `node tests/retos_test.cjs`.

## Autoría

Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)) y Lorella Giovannelli ([0000-0002-6422-341X](https://orcid.org/0000-0002-6422-341X), responsable de la asignatura, Università del Piemonte Orientale). Afiliación de quien no lleva otra indicada: Universidad Miguel Hernández de Elche. Lorella Giovannelli (ORCID 0000-0002-6422-341X, afiliación UPO en ORCID, confianza alta) figura como responsable de la asignatura en el programa UPO y se incluye como coautora: conviene que confirme su conformidad para publicar bajo MIT. Ibrahim Hanno consta como docente, sin ORCID encontrado, y no se incluye como coautor sin su conformidad. Roles CRediT y conformidad de cada autor con la licencia: pendientes de confirmar antes de la publicación.

## Licencia y cita

Código bajo licencia MIT (`LICENSE`). [![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25584066.svg)](https://doi.org/10.5281/zenodo.25584066)

Borrás Rocher, F. y Giovannelli, L. (2026). *umh8704: interactive labs for principles of formulation (EMOTION Erasmus Mundus Master)* (versión 1.0.0) [Software]. El DOI 10.5281/zenodo.25584066 reúne todas las versiones; el de la versión 1.0.0 es 10.5281/zenodo.25584067. Los metadatos de cita están en `CITATION.cff`.
