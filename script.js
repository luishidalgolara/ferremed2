// Navegación responsive
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Animación de entrada para elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animar
const animateElements = document.querySelectorAll('.feature, .service-card, .info-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Prevenir comportamiento por defecto en botones de WhatsApp
document.querySelectorAll('a[href^="https://wa.me"]').forEach(link => {
    link.addEventListener('click', (e) => {
        // Permitir que el enlace funcione normalmente
        const href = link.getAttribute('href');
        window.open(href, '_blank');
        e.preventDefault();
    });
});

// ============= SISTEMA DE TIENDA =============

// Formatear precio en pesos chilenos
function formatearPrecio(precio) {
    return '$' + precio.toLocaleString('es-CL');
}

// Capitalizar primera letra
function capitalizarTexto(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Crear HTML de un producto
function crearProductoHTML(producto) {
    const categoriaFormateada = capitalizarTexto(producto.categoria);
    const mensajeWhatsApp = encodeURIComponent(`Hola, consulto por el ${producto.nombre}`);
    
    // Crear slides de imágenes
    const imagenesHTML = producto.imagenes.map((img, index) => `
        <div class="galeria-slide ${index === 0 ? 'active' : ''}">
            <img src="${img}" alt="${producto.nombre} - Imagen ${index + 1}">
        </div>
    `).join('');
    
    // Crear dots de navegación
    const dotsHTML = producto.imagenes.map((_, index) => `
        <span class="galeria-dot ${index === 0 ? 'active' : ''}" data-slide="${index}"></span>
    `).join('');
    
    return `
        <div class="producto-card" data-categoria="${producto.categoria}" data-producto-id="${producto.id}">
            <div class="producto-imagen">
                <div class="galeria-imagenes">
                    ${imagenesHTML}
                    ${producto.imagenes.length > 1 ? `
                        <button class="galeria-arrow galeria-arrow-left" aria-label="Anterior">‹</button>
                        <button class="galeria-arrow galeria-arrow-right" aria-label="Siguiente">›</button>
                        <div class="galeria-nav">
                            ${dotsHTML}
                        </div>
                    ` : ''}
                </div>
                <span class="producto-badge">${producto.disponible ? 'Disponible' : 'Agotado'}</span>
            </div>
            <div class="producto-info">
                <span class="producto-categoria">${categoriaFormateada}</span>
                <h3 class="producto-nombre">${producto.nombre}</h3>
                <p class="producto-descripcion">${producto.descripcion}</p>
                <div class="producto-footer">
                    <div class="producto-precio">
                        <span class="producto-precio-label">Desde</span>
                        ${formatearPrecio(producto.precio)}
                    </div>
                    <a href="https://wa.me/56993649795?text=${mensajeWhatsApp}" target="_blank" class="btn-consultar">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        Consultar
                    </a>
                </div>
            </div>
        </div>
    `;
}

// Renderizar productos
function renderizarProductos(productosFiltrados = productos) {
    const container = document.getElementById('productos-container');
    
    if (productosFiltrados.length === 0) {
        container.innerHTML = `
            <div class="sin-productos">
                <div class="sin-productos-icon">📦</div>
                <p>No hay productos disponibles en esta categoría</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = productosFiltrados.map(producto => crearProductoHTML(producto)).join('');
    
    // Aplicar animación de entrada
    const productosCards = container.querySelectorAll('.producto-card');
    productosCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Inicializar galerías de imágenes
    inicializarGalerias();
}

// Sistema de navegación de galería de imágenes
function inicializarGalerias() {
    const productoCards = document.querySelectorAll('.producto-card');
    
    productoCards.forEach(card => {
        const slides = card.querySelectorAll('.galeria-slide');
        const dots = card.querySelectorAll('.galeria-dot');
        const arrowLeft = card.querySelector('.galeria-arrow-left');
        const arrowRight = card.querySelector('.galeria-arrow-right');
        
        if (slides.length <= 1) return; // Si solo hay una imagen, no hay navegación
        
        let currentSlide = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            dots[index].classList.add('active');
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }
        
        // Event listeners para flechas
        if (arrowRight) {
            arrowRight.addEventListener('click', (e) => {
                e.preventDefault();
                nextSlide();
            });
        }
        
        if (arrowLeft) {
            arrowLeft.addEventListener('click', (e) => {
                e.preventDefault();
                prevSlide();
            });
        }
        
        // Event listeners para dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                currentSlide = index;
                showSlide(currentSlide);
            });
        });
    });
}

// Renderizar filtros
function renderizarFiltros() {
    const container = document.getElementById('filtros-container');
    
    container.innerHTML = categorias.map(categoria => `
        <button class="filtro-btn ${categoria.id === 'todos' ? 'active' : ''}" data-categoria="${categoria.id}">
            ${categoria.nombre}
        </button>
    `).join('');
    
    // Agregar event listeners a los filtros
    const botonesFiltro = container.querySelectorAll('.filtro-btn');
    botonesFiltro.forEach(boton => {
        boton.addEventListener('click', function() {
            // Remover clase active de todos los botones
            botonesFiltro.forEach(btn => btn.classList.remove('active'));
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Filtrar productos
            const categoriaSeleccionada = this.dataset.categoria;
            
            if (categoriaSeleccionada === 'todos') {
                renderizarProductos(productos);
            } else {
                const productosFiltrados = productos.filter(p => p.categoria === categoriaSeleccionada);
                renderizarProductos(productosFiltrados);
            }
        });
    });
}

// Inicializar tienda al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    // Solo inicializar si existen los contenedores
    if (document.getElementById('productos-container') && document.getElementById('filtros-container')) {
        renderizarFiltros();
        renderizarProductos();
    }
});