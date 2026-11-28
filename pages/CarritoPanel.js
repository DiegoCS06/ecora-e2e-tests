import { BasePage } from './BasePage.js';
import { HeaderComponent } from './HeaderComponent.js';

// Panel lateral "Tu bolsa" (CartSide.vue)
export class CarritoPanel extends BasePage {
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.panel = page.locator('aside.cart-side');
    this.titulo = this.panel.locator('.cart-header__title');
    this.items = this.panel.locator('article.cart-item');
    this.mensajeVacio = this.panel.locator('.cart-empty__text');
    this.total = this.panel.locator('.cart-footer__total-valor');
    this.botonPagar = this.panel.getByRole('button', { name: /^Pagar/ });
    this.mensajeSinSesion = this.panel.locator('.cart-login-msg');
    this.botonCerrar = this.panel.getByRole('button', { name: 'Cerrar carrito' });
  }

  async abrir() {
    await this.header.botonCarrito.click();
  }

  item(nombre) {
    return this.items.filter({
      has: this.page.getByRole('heading', { name: nombre, exact: true }),
    });
  }

  // Quitar pide confirmación: primero la "✕" y luego "Sí"
  async quitar(nombre) {
    const item = this.item(nombre);
    await item.getByRole('button', { name: 'Eliminar producto' }).click();
    await item.getByRole('button', { name: 'Sí', exact: true }).click();
  }

  // El formato del precio depende del idioma del navegador: se comparan solo los dígitos
  async totalNumerico() {
    const texto = await this.total.innerText();
    return Number(texto.replace(/\D/g, ''));
  }

  // Frontera con la Persona 3: desde aquí empieza el checkout
  async irAPagar() {
    await this.botonPagar.click();
  }
}
