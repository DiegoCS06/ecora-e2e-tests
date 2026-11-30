// Genera data/productos.json y data/carrito.json a partir de los productos REALES de la API.
// Uso (con la API corriendo):  npm run datos:productos
import 'dotenv/config';
import { readFileSync, writeFileSync } from 'node:fs';

const API_URL = process.env.API_URL || 'http://localhost:3000';
const rutaProductos = new URL('../data/productos.json', import.meta.url);
const rutaCarrito = new URL('../data/carrito.json', import.meta.url);

const respuesta = await fetch(`${API_URL}/api/productos`);
if (!respuesta.ok) {
  throw new Error(`GET ${API_URL}/api/productos respondió ${respuesta.status}. ¿Está corriendo la API?`);
}
const productosApi = await respuesta.json();

// Se evitan los productos que crean las pruebas de la Persona 3 (prefijo E2E-)
const candidatos = productosApi.filter((p) => p.nombre && p.tallas?.length && !p.nombre.startsWith('E2E-'));
if (candidatos.length < 2) {
  throw new Error('Se necesitan al menos 2 productos en la base de datos.');
}

const catalogo = candidatos.slice(0, 6).map((p) => ({
  nombre: p.nombre,
  precio: p.precio,
  precioNumero: Number(`${p.precio}`.replace(/\D/g, '')),
  tallas: p.tallas,
}));

const productosActuales = JSON.parse(readFileSync(rutaProductos, 'utf-8'));
const carritoActual = JSON.parse(readFileSync(rutaCarrito, 'utf-8'));

const [a, b] = catalogo;
const conVariasTallas = catalogo.find((p) => p.tallas.length > 1);

const carrito = {
  ...carritoActual,
  agregar: [
    { producto: a.nombre, talla: a.tallas[0], cantidad: 1 },
    { producto: b.nombre, talla: b.tallas[0], cantidad: 2 },
  ],
  quitar: {
    productos: [
      { producto: a.nombre, talla: a.tallas[0], cantidad: 1 },
      { producto: b.nombre, talla: b.tallas[0], cantidad: 1 },
    ],
    quitar: a.nombre,
  },
  sinTalla: conVariasTallas ? { producto: conVariasTallas.nombre } : null,
};

writeFileSync(rutaProductos, JSON.stringify({ ...productosActuales, catalogo }, null, 2) + '\n');
writeFileSync(rutaCarrito, JSON.stringify(carrito, null, 2) + '\n');

console.log(`Productos guardados: ${catalogo.length}`);
catalogo.forEach((p) => console.log(` - ${p.nombre} (${p.precio}) tallas: ${p.tallas.join(', ')}`));
if (!conVariasTallas) {
  console.log('AVISO: ningún producto tiene varias tallas; la prueba de "sin talla" se omitirá.');
}
