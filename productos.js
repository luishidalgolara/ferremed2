// Base de datos de productos - Ferremed
const productos = [
    {
        id: 1,
        nombre: "Taladro Percutor Profesional",
        categoria: "herramientas",
        descripcion: "Taladro de impacto 13mm con velocidad variable, ideal para trabajos pesados en mampostería y metal.",
        precio: 89990,
        imagenes: [
            "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
            "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600",
            "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600"
        ],
        disponible: true
    },
    {
        id: 2,
        nombre: "Pintura Látex Interior/Exterior",
        categoria: "pinturas",
        descripcion: "Pintura látex de alta cobertura, secado rápido. Disponible en múltiples colores. Balde 15 litros.",
        precio: 42990,
        imagenes: [
            "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600",
            "https://images.unsplash.com/photo-1581092160607-ee67e4e9e1b9?w=600",
            "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600"
        ],
        disponible: true
    },
    {
        id: 3,
        nombre: "Cemento Especial",
        categoria: "construccion",
        descripcion: "Cemento de alta resistencia para todo tipo de construcciones. Saco de 42.5kg.",
        precio: 8990,
        imagenes: [
            "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600",
            "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
            "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600"
        ],
        disponible: true
    },
    {
        id: 4,
        nombre: "Cable Eléctrico THW",
        categoria: "electricidad",
        descripcion: "Cable de cobre calibre 12 AWG, certificado. Rollos de 100 metros.",
        precio: 65990,
        imagenes: [
            "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=600",
            "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600",
            "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=600"
        ],
        disponible: true
    },
    {
        id: 5,
        nombre: "Set de Herramientas 120 Piezas",
        categoria: "herramientas",
        descripcion: "Kit completo de herramientas manuales con estuche. Ideal para hogar y profesionales.",
        precio: 125990,
        imagenes: [
            "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600",
            "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
            "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=600"
        ],
        disponible: true
    },
    {
        id: 6,
        nombre: "Grifería Monomando Baño",
        categoria: "plomeria",
        descripcion: "Grifería moderna cromada con cartucho cerámico. Fácil instalación y ahorro de agua.",
        precio: 34990,
        imagenes: [
            "https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=600",
            "https://images.unsplash.com/photo-1581092160607-ee67e4e9e1b9?w=600",
            "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600"
        ],
        disponible: true
    },
    {
        id: 7,
        nombre: "Sierra Circular 7 1/4",
        categoria: "herramientas",
        descripcion: "Sierra circular profesional 1800W, guía láser, profundidad ajustable.",
        precio: 78990,
        imagenes: [
            "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600",
            "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600",
            "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600"
        ],
        disponible: true
    },
    {
        id: 8,
        nombre: "Esmalte al Agua",
        categoria: "pinturas",
        descripcion: "Esmalte sintético base agua, acabado brillante. Secado rápido. 1 litro.",
        precio: 18990,
        imagenes: [
            "https://images.unsplash.com/photo-1581092160607-ee67e4e9e1b9?w=600",
            "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600",
            "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600"
        ],
        disponible: true
    }
];

// Categorías disponibles
const categorias = [
    { id: "todos", nombre: "Todos los Productos" },
    { id: "herramientas", nombre: "Herramientas" },
    { id: "pinturas", nombre: "Pinturas" },
    { id: "construccion", nombre: "Construcción" },
    { id: "electricidad", nombre: "Electricidad" },
    { id: "plomeria", nombre: "Plomería" }
];