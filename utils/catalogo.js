import { cargarJson } from './datos.js';

// Devuelve los datos esperados de un producto (nombre, precio, tallas) a partir de productos.json
export function productoPorNombre(nombre) {
  const producto = cargarJson('productos.json').catalogo.find((p) => p.nombre === nombre);
  if (!producto) {
    throw new Error(`El producto "${nombre}" no está en data/productos.json`);
  }
  return producto;
}
