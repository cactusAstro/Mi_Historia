# Mi historia

Mi web personal. Es privada y local: no está en internet y no hay que subirla a ningún sitio.

## Abrirla

Doble clic en `index.html`. No necesita conexión ni instalar nada.

## Cambiar cosas

| Quiero cambiar… | Dónde |
|---|---|
| Textos, fechas, notas, marcas del gym, logros, lista de 2027, la carta | `data/datos.js` |
| Una foto | Se mete en `img/` y se pone su nombre en `archivo`, en `data/datos.js` |
| Colores, tamaños, espacios | `css/estilos.css` (los colores están arriba del todo) |
| Cómo funciona algo | `js/main.js` |

En cada foto, `alt` es la descripción, `pie` es el texto de debajo y `centro` (opcional, por ejemplo `"50% 12%"`) dice qué parte se ve si la foto sale recortada. Si falta una foto, sale una tarjeta de «Foto pendiente».

Los nombres de archivo van sin tildes, sin ñ y sin espacios.

## La carta a mi yo de 2027

Se escribe en `data/datos.js`, en `carta`, casi al final. Cambio la línea del `TODO` por mi texto, guardo y recargo. Una línea en blanco separa los párrafos.

El sobre se abre a partir del día que pone en `abre` y se guía por la fecha del navegador. No es una caja fuerte: quien abra `datos.js` puede leerla antes.

## Se guarda solo

El modo claro u oscuro y lo marcado en la lista de 2027 se guardan en el navegador. Si cambio de navegador, empiezan de cero.

## Lo que no puede salir nunca

Dirección, correos, teléfonos, usuarios, contraseñas, nada del juzgado, ni apellidos de otras personas.

## Letras

Anton e Inter, gratuitas (licencia SIL Open Font License 1.1). Están dentro de `fonts/`.
