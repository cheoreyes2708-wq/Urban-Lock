let carrito = [];
let total = 0;

// MOSTRAR CATEGORIAS
function mostrarCategoria(id){
document.querySelectorAll('.categoria').forEach(c=>{
c.style.display="none";
});
document.getElementById(id).style.display="block";
}

// AGREGAR PRODUCTO
function agregarCarrito(nombre, precio){

let producto = carrito.find(p => p.nombre === nombre);

if(producto){
producto.cantidad++;
}else{
carrito.push({nombre, precio, cantidad:1});
}

actualizarCarrito();
}

// ACTUALIZAR
function actualizarCarrito(){
let lista = document.getElementById("listaCarrito");
lista.innerHTML="";
total = 0;

carrito.forEach((item,index)=>{
total += item.precio * item.cantidad;

let li = document.createElement("li");

li.innerHTML = `
${item.nombre} - S/${item.precio} x ${item.cantidad}
<button onclick="aumentar(${index})">➕</button>
<button onclick="disminuir(${index})">➖</button>
<button onclick="eliminar(${index})">❌</button>
`;

lista.appendChild(li);
});

document.getElementById("total").textContent = "Total: S/" + total;
}

// AUMENTAR
function aumentar(i){
carrito[i].cantidad++;
actualizarCarrito();
}

// DISMINUIR
function disminuir(i){
if(carrito[i].cantidad > 1){
carrito[i].cantidad--;
}else{
carrito.splice(i,1);
}
actualizarCarrito();
}

// ELIMINAR
function eliminar(i){
carrito.splice(i,1);
actualizarCarrito();
}