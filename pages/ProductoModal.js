import { BasePage } from './BasePage.js';

// Ventana de detalle de un producto (ProductDetalle.vue)
export class ProductoModal extends BasePage {
  constructor(page) {
    super(page);
    this.modal = page.locator('.detail-modal');
    this.titulo = this.modal.getByRole('heading', { level: 2 });
    this.precio = this.modal.locator('.detail-price');
    this.cantidad = this.modal.locator('.cart-quantity');
    this.botonAgregar = this.modal.getByRole('button', { name: 'Añadir al carrito' });
    this.botonCerrar = this.modal.getByRole('button', { name: 'Cerrar' });
    this.mensajeError = this.modal.locator('.msg--error');
  }

  talla(nombre) {
    return this.modal.getByRole('button', { name: nombre, exact: true });
  }

  async elegirTalla(nombre) {
    await this.talla(nombre).click();
  }

  async fijarCantidad(cantidad) {
    await this.cantidad.fill(String(cantidad));
  }

  async agregar({ talla, cantidad = 1 } = {}) {
    if (talla) await this.elegirTalla(talla);
    await this.fijarCantidad(cantidad);
    await this.botonAgregar.click();
  }

  async cerrar() {
    await this.botonCerrar.click();
  }
}
