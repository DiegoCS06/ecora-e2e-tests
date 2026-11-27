export class BasePage {
    constructor(page) {
        this.page = page;
    }
    async ir(ruta = '/') {
        await this.page.goto(ruta);
    }
    async leerSesion() {
        return this.page.evaluate(() => localStorage.getItem('ecoraSesion'));
    }
}