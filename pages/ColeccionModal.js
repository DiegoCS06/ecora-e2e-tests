import { BasePage } from './BasePage.js';

// Ventana "Colección Ecora", que se abre con el botón "Ver Colección" del Hero (CollectionModal.vue)
export class ColeccionModal extends BasePage {
  constructor(page) {
    super(page);
    this.botonVerColeccion = page.getByRole('button', { name: 'Ver Colección', exact: true });
    this.modal = page.locator('.modal-content');
    this.buscador = this.modal.getByPlaceholder('Buscar por nombre');
    this.tarjetas = this.modal.locator('article.item-card');
    this.mensajeSinResultados = this.modal.locator('.empty-state');
    this.botonCerrar = this.modal.getByRole('button', { name: 'Cerrar' });
  }

  tarjeta(nombre) {
    return this.tarjetas.filter({
      has: this.page.getByRole('heading', { name: nombre, exact: true }),
    });
  }

  async abrirDesdeHero() {
    await this.botonVerColeccion.click();
  }

  async buscar(texto) {
    await this.buscador.fill(texto);
  }
}
