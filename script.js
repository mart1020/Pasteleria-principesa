/// Base de datos de productos
//------------------------------------------

const productos = [
    { id: 1, nombre: "Selva Negra", categoria: "torta", precio: 9500,descripcion:"Torta rica",oferta: true, img: "asset/img/Productos/torta selva negra.png" },
    { id: 2, nombre: "Budin con frutas", categoria: "budin", precio: 4500,descripcion:"Torta rica",oferta: true, img: "asset/img/Productos/budin.png" },
    { id: 3, nombre: "Pan dulce", categoria: "panaderia dulce", precio: 2200,descripcion:"Torta rica", oferta: false, img: "asset/img/Productos/pan dulce.png" },
    { id: 4, nombre: "Postre de frutilla, crema y chocolate", categoria: "postre", precio: 5000,descripcion:"Torta rica", oferta: false, img: "asset/img/Productos/postres crema, frutilla y chocolate.png" },
    { id: 5, nombre: "Rosca de pascua", categoria: "panaderia dulce", precio: 5000,descripcion:"Torta rica", oferta: false, img: "asset/img/Productos/rosca de pascua.jpeg" },
    { id: 6, nombre: "Torta bautismo", categoria: "torta", precio: 5000,descripcion:"Torta rica", oferta: false, img: "asset/img/Productos/torta bautismo.png" },
    { id: 7, nombre: "Huevo de pascua", categoria: "postre", precio: 5000,descripcion:"Torta rica", oferta: false, img: "asset/img/Productos/fotopaginahuevo.png" },


];

//----------------------------------------------------
//---------------------------------------------------



// tarjetas en el HTML
function renderizar(lista, targetId) {
    const contenedor = document.getElementById(targetId);
    if (!contenedor) return;
    contenedor.innerHTML = "";
    lista.forEach(p => {
        contenedor.innerHTML += `
            <div class="col">
                <div class="card h-100 shadow-sm border-0">
                    <img src="${p.img}" class="card-img-top" alt="${p.nombre}">
                    <div class="card-body text-center">
                        <h5 class="fw-bold">${p.nombre}</h5>
                        <p class="fw-bold">${p.descripcion}</p>
                        <p class="text-danger fs-5">$${p.precio}</p>
                        <button onclick="pedirWhatsApp('${p.nombre}')" class="btn btn-success w-100"><i class="bi bi-whatsapp me-2"></i>Consultar por WhatsApp</button>
                    </div>
                </div>
            </div>`;
    });
}

function filtrarProductos(cat) {
    if (cat === 'todos') renderizar(productos, 'contenedor-productos');
    else renderizar(productos.filter(p => p.categoria === cat), 'contenedor-productos');
}

function pedirWhatsApp(nombre) {
    window.open(`https://wa.me/5493813503702?text=Hola! Quiero pedir: ${nombre}`, '_blank');
}


document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('contenedor-ofertas')) {
        renderizar(productos.filter(p => p.oferta), 'contenedor-ofertas');
    }
    if (document.getElementById('contenedor-productos')) {
        renderizar(productos, 'contenedor-productos');
    }
    
    
    if (document.getElementById('contact-form')) {
        emailjs.init("-EUtD8BeIx6jLl89T");
        document.getElementById('contact-form').onsubmit = function(e) {
            e.preventDefault();
            emailjs.sendForm('default_service', 'template_0s7eyyc', this)
                .then(() => alert("Tu mensaje fue enviado!, nos contactaremos pronto con usted 😊"), () => alert("Error!, el mensaje no pudo ser mandado!"));
        };
    }
});