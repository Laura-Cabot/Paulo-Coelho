# 📚 Librería Paulo Coelho

Este proyecto es un sitio web de e-commerce sobre la obra de Paulo Coelho. Simula una librería online donde los usuarios pueden explorar un catálogo de libros, ver sus detalles, agregarlos al carrito y realizar una compra simulada.

---

## 🛠️ Tecnologías Utilizadas

-   **HTML5** → Estructura del sitio web.
-   **CSS3** → Estilos y diseño visual.
-   **JavaScript (ES6)** → Lógica principal de la aplicación.
-   **JSON** → Base de datos local de productos.
-   **LocalStorage** → Persistencia del carrito de compras.
-   **Bootstrap 5** → Diseño rápido y responsivo.
-   **SweetAlert2** → Notificaciones y alertas interactivas.

---

## 📂 Estructura del Proyecto

├── assents/
│   ├── img-libros/           # Imágenes de los libros
│   └── favicon.png           # Ícono del sitio
│
├── data/
│   └── productos.json        # Base de datos de productos
│
├── pages/
│   ├── carrito.html          # Página del carrito de compras
│   ├── catalogo.html         # Página del catálogo completo
│   ├── contacto.html         # Página del formulario de contacto
│   ├── detalle.html          # Página de detalle de cada producto
│   └── evento.html           # Página del evento "Café Literario"
│
├── src/
│   ├── alerts.js             # Funciones de alerta personalizadas
│   ├── app.js                # Lógica global (carga de productos, carrito)
│   ├── carrito.js            # Lógica específica de la página de carrito
│   ├── contacto.js           # Lógica del formulario de contacto
│   ├── detalle.js            # Lógica de la página de detalle de producto
│   └── evento.js             # Lógica de la página de evento
│
├── styles/
│   ├── carrito.css           # Estilos para el carrito
│   ├── catalogo.css          # Estilos para el catálogo
│   ├── contacto.css          # Estilos para el contacto
│   ├── evento.css            # Estilos para el evento
│   ├── detalle.css           # Estilos para el detalle
│   └── styles.css            # Estilos generales del sitio
│
├── index.html                # Página de inicio
└── README.md                 # Documentación del proyecto

---

## 🚀 Funcionalidades y Conceptos Aplicados

### **Conceptos Clave**

-   **`fetch` y `AJAX`**: La aplicación utiliza **`fetch`** para cargar de forma asíncrona la información de los libros desde el archivo `productos.json`. Esto es un ejemplo de **AJAX** (JavaScript Asíncrono), ya que el contenido se actualiza sin recargar la página completa.
-   **`Promesas`**: El uso de `fetch` devuelve una **promesa**, que se maneja con `.then()` para procesar los datos una vez que se han cargado con éxito.
-   **`Objetos` y `Arrays`**: Cada libro y cada ítem en el carrito es un **objeto** con propiedades (`id`, `titulo`, `precio`). Estos objetos se almacenan y gestionan dentro de un **array**, facilitando la manipulación de datos.
-   **`Eventos`**: Se utilizan **eventos** de usuario, como `click` en los botones ("Agregar al carrito", "Eliminar") y `submit` en el formulario de contacto, para ejecutar la lógica de la aplicación.

### **Funcionalidades**

-   **Catálogo Dinámico**: El catálogo de libros se renderiza automáticamente a partir de los datos del JSON.
-   **Carrito de Compras**: Permite agregar, eliminar y modificar la cantidad de productos. Su estado persiste en `localStorage`.
-   **Formulario de Contacto**: Valida que los campos requeridos estén completos antes de simular el envío.

---

## ▶️ Cómo Ejecutar el Proyecto

1.  Descargar o clonar el repositorio. Git clone https://gitahub.com/Laura-Cabot/Paulo-Coelho.git
2.  Abrir la carpeta del proyecto en **Visual Studio Code**.
3.  Utilizar la extensión **Live Server** para abrir `index.html`.
   
-🌐 Despliegue en Netlify

Puedes ver el sitio en vivo aquí:

👉 https://68cb43abb53921f9add59037--paulo-coelho.netlify.app/

## ⚠️ Nota

Este proyecto fue desarrollado **con fines educativos**. Las imágenes, precios y comentarios son ficticios y se utilizan únicamente para simular la funcionalidad de un e-commerce.
