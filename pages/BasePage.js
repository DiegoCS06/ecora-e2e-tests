export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async ir(ruta = '/') {
    await this.page.goto(ruta);
  }

  async leerSesion() {
    const texto = await this.page.evaluate(() => localStorage.getItem('ecoraSesion'));
    return texto ? JSON.parse(texto) : null;
  }

  async leerToken() {
    return this.page.evaluate(() => localStorage.getItem('ecoraToken'));
  }
}