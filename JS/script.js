// ARRAY DE PRODUCTOS
const productos = ["Perfume", "Auriculares", "Notebook", "Celular"];
const precios = [30000, 45000, 500000, 250000];

// VARIABLES
let carrito = [];
let total = 0;

// FUNCION 1: mostrar productos
function mostrarProductos() {

    console.log("PRODUCTOS DISPONIBLES");

    for (let i = 0; i < productos.length; i++) {

        console.log(i + " - " + productos[i] + " $" + precios[i]);

    }

}

// FUNCION 2: elegir producto
function elegirProducto() {

    let opcion = prompt(
        "Elegí el número del producto que querés comprar:\n" +
        "0 Perfume\n" +
        "1 Auriculares\n" +
        "2 Notebook\n" +
        "3 Celular"
    );

    return opcion;

}

// FUNCION 3: procesar compra
function procesarCompra(opcion) {

    if (opcion >= 0 && opcion < productos.length) {

        carrito.push(productos[opcion]);

        total = total + precios[opcion];

        alert("Agregaste: " + productos[opcion]);

    } else {

        alert("Producto no válido");

    }

}

// FUNCION 4: mostrar resultado
function finalizarCompra() {

    console.log("Productos comprados:");

    for (let producto of carrito) {

        console.log(producto);

    }

    alert("El total de tu compra es: $" + total);

}

// PROGRAMA PRINCIPAL
let continuar = true;

while (continuar) {

    mostrarProductos();

    let opcion = elegirProducto();

    procesarCompra(opcion);

    continuar = confirm("¿Querés seguir comprando?");

}

finalizarCompra();