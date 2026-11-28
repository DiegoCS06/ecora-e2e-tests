import { BasePage } from './BasePage.js';
import { ProductoModal } from './ProductoModal.js';

// Sección "Colección Actual" de la página principal (CollectionSection.vue)
export class CatalogoSection extends BasePage {
  constructor(page) {
    super(page);
    this.seccion = page.locator('#coleccion');
    this.tarjetas = this.seccion.locator('article.coleccion__card');
    this.botonVerTodo = this.seccion.getByRole('button', { name: 'Ver toda la colección' });
  }

  tarjeta(nombre) {
    return this.tarjetas.filter({
      has: this.page.getByRole('heading', { name: nombre, exact: true }),
    });
  }

  precioDe(nombre) {
    return this.tarjeta(nombre).locator('.coleccion__card-precio');
  }

  // La sección muestra 6 productos; el resto aparece con "Ver toda la colección"
  async verColeccionCompleta() {
    await this.tarjetas.first().waitFor();
    if (await this.botonVerTodo.isVisible()) {
      await this.botonVerTodo.click();
    }
  }

  async abrirDetalle(nombre) {
    await this.tarjeta(nombre).click();
  }

  // Flujo completo: abrir el detalle, elegir talla y cantidad y agregar
  async agregarAlCarrito({ producto, talla, cantidad = 1 }) {
    await this.verColeccionCompleta();
    await this.abrirDetalle(producto);
    const detalle = new ProductoModal(this.page);
    await detalle.agregar({ talla, cantidad });
    await detalle.modal.waitFor({ state: 'hidden' });
  }
}
