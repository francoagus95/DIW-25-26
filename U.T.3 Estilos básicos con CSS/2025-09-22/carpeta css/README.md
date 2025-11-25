# Ejercicios de Selectores CSS

Hola, alumnos. Abrid el archivo `index.html` en vuestro navegador para ver la estructura de la página. Vuestro objetivo es escribir el código CSS en el archivo `style.css` para cumplir con los siguientes requisitos.

---

### Ejercicio 1: Selectores de Etiqueta

El objetivo es familiarizarse con la selección de elementos por su nombre de etiqueta (`body`, `h1`, `p`, etc.).

1.  Cambia el color de fondo de toda la página. Usa la etiqueta `body` y asígnale el color `#f0f8ff` (AliceBlue).
2.  Cambia la fuente de todos los párrafos (`p`). Usa la propiedad `font-family` con el valor `sans-serif`.
3.  Centra el título principal `h1`. Usa la propiedad `text-align`.

---

### Ejercicio 2: Selector de ID

El selector de ID se usa para un único elemento.

1.  El `article` con el ID `articulo-principal` debe tener un borde sólido de 1 píxel de color gris (`#ccc`).

---

### Ejercicio 3: Selectores de Clase

Las clases se usan para agrupar elementos y aplicarles el mismo estilo.

1.  El párrafo con la clase `parrafo-destacado` debe tener el texto en negrita.
2.  El `div` con la clase `caja-secundaria` debe tener un color de fondo `#e9ecef` y un `padding` de `15px`.

---

### Ejercicio 4: Combinador de Hijo Directo (`>`)

Este combinador selecciona solo los elementos que son hijos directos de otro.

1.  Cambia el color de los `li` que son hijos directos de la `ul` a `blue`. Fíjate cómo el "Sub-elemento 2.1" no debería cambiar de color, ya que no es un hijo directo.

---

### Ejercicio 5: Combinador de Hermano Adyacente (`+`)

Este combinador selecciona un elemento que viene inmediatamente después de otro.

1.  Selecciona el primer párrafo (`p`) que viene justo después del `div` con la clase `caja-secundaria` y ponle un estilo de fuente itálico.

---

### Ejercicio 6: Combinador de Hermanos Generales (`~`)

Este combinador selecciona todos los hermanos que vienen después de un elemento específico.

1.  Cambia el color de texto a `green` de todos los párrafos (`p`) que son hermanos del `div` con la clase `caja-secundaria`.

---

## Nuevos Ejercicios de Combinadores

### Ejercicio 7: Combinador Descendente

1.  Selecciona todos los párrafos (`p`) que están dentro del `div` con la clase `caja-combinadores` y ponles un color de fondo `lightblue`.

---

### Ejercicio 8: Combinador de Hijo Directo (`>`)

1.  Selecciona solo los `span` que son hijos directos de `.caja-combinadores` y ponles un borde de `1px dotted red`.

---

### Ejercicio 9: Combinador de Hermano Adyacente (`+`)

1.  Selecciona el `p` que viene inmediatamente después de un `span` dentro de `.caja-combinadores` y ponle el texto en mayúsculas (`text-transform: uppercase`).

---

### Ejercicio 10: Combinador de Hermanos Generales (`~`)

1.  Selecciona todos los `span` que son hermanos de otro `span` dentro de `.caja-combinadores` y dales un color de texto `purple`.

---

### Ejercicio 11: Selector de Atributo (que empieza por)

1.  Selecciona todos los enlaces (`a`) cuyo `href` empieza con `https` y ponles un color `green`.

---

### Ejercicio 12: Selector de Atributo (que termina en)

1.  Selecciona todos los enlaces (`a`) cuyo `href` termina en `.com` y subráyalos (`text-decoration: underline`).

---

### Ejercicio 13: Selector de Atributo (que contiene)

1.  Selecciona todas las imágenes (`img`) cuyo `alt` contiene la palabra `paisaje` y dales un borde de `3px solid orange`.

---

### Ejercicio 14: Pseudoclase `:nth-child` (par)

1.  Selecciona los `li` que son pares (even) dentro de la lista con clase `lista-items` y ponles un color de fondo `#f2f2f2`.

---

### Ejercicio 15: Pseudoclase `:nth-of-type` (impar)

1.  Selecciona los `li` que son impares (odd) dentro de `lista-items` y ponles el texto en negrita (`font-weight: bold`).

---

### Ejercicio 16: Pseudoclase `:last-child`

1.  Selecciona el último párrafo (`p`) dentro de la sección `nuevos-ejercicios` y dale un `margin-top` de `20px` y un borde superior (`border-top`) de `1px solid black`.

---

¡Mucha suerte! Cuando termines, puedes comparar tus resultados con el archivo `solucion.css`.