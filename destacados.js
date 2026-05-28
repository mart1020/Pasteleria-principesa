
/// BASE DE DATOS DE DESTACADOS DEL MES ------------------------------------
//------------------------------------------------------------------

const productosDestacados = [
    { id: 101, nombre: "Torta Especial de Bodas", precio: 15000, img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=400", desc: "Edición limitada del mes con flores naturales." },
    { id: 102, nombre: "Box de Macarons x12", precio: 4500, img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=400", desc: "Surtido de sabores frutales y chocolate." },
    { id: 103, nombre: "Cheesecake de Maracuyá", precio: 7800, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400", desc: "Nuestra tarta más vendida del verano." },
    { id: 104, nombre: "Red Velvet Premium", precio: 9200, img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=400", desc: "Sabor intenso y crema de queso suave." },
    { id: 105, nombre: "Budín de Arándanos", precio: 2800, img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=400", desc: "Frutos frescos y glaseado cítrico." }
];

//----------------------------------------------------------------------------
//-----------------------------------------------------------------------

let pagActualDestacados = 1;
const productosPorPagina = 3;

function renderizarDestacados() {
    const contenedor = document.getElementById('contenedor-destacados');
    if (!contenedor) return;

    contenedor.innerHTML = "";

    const inicio = (pagActualDestacados - 1) * productosPorPagina;
    const fin = inicio + productosPorPagina;
    const visibles = productosDestacados.slice(inicio, fin);

    visibles.forEach(p => {
        contenedor.innerHTML += `
            <div class="col animate-fade-in">
                <div class="card h-100 shadow-sm border-0 position-relative">
                    <span class="position-absolute top-0 start-0 badge bg-danger m-2">Top del Mes</span>
                    <img src="${p.img}" class="card-img-top rounded-top" alt="${p.nombre}">
                    <div class="card-body text-center d-flex flex-column">
                        <h5 class="card-title fw-bold">${p.nombre}</h5>
                        <p class="card-text text-muted small flex-grow-1">${p.desc}</p>
                        <p class="text-danger fw-bold fs-4">$${p.precio}</p>
                        <button onclick="consultarWhatsAppDestacado('${p.nombre}')" class="btn btn-success w-100 py-2 fw-bold">
                            <i class="bi bi-whatsapp me-2"></i>Consultar por WhatsApp
                        </button>
                    </div>
                </div>
            </div>`;
    });

    actualizarControles();
}

// Nueva función de consulta directa
function consultarWhatsAppDestacado(nombreProducto) {
    const telefono = "5493813503702"; 
    const mensaje = encodeURIComponent(`¡Hola! Me gustaría consultar por el producto destacado del mes: ${nombreProducto}.`);
    window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
}

// --- Paginación ---
function actualizarControles() {
    const info = document.getElementById('info-pag-dest');
    if (info) info.innerText = `Página ${pagActualDestacados}`;
}

function cambiarPaginaDestacados(direccion) {
    const maxPaginas = Math.ceil(productosDestacados.length / productosPorPagina);
    if (pagActualDestacados + direccion < 1 || pagActualDestacados + direccion > maxPaginas) return;
    
    pagActualDestacados += direccion;
    renderizarDestacados();
}

// Iniciar al cargar
document.addEventListener('DOMContentLoaded', renderizarDestacados);

// ---  Contador Regresivo (Cada 1 seg) ---
const fechaLimite = new Date(2026, 12, 31, 23, 59, 59).getTime(); 
setInterval(() => {
    const ahora = new Date().getTime();
    const distancia = fechaLimite - ahora;
    const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distancia % (1000 * 60)) / 1000);

    if (document.getElementById("dias")) {
        document.getElementById("dias").innerText = d < 10 ? "0" + d : d;
        document.getElementById("horas").innerText = h < 10 ? "0" + h : h;
        document.getElementById("minutos").innerText = m < 10 ? "0" + m : m;
        document.getElementById("segundos").innerText = s < 10 ? "0" + s : s;
    }
}, 1000);