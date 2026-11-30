import { BasePage } from './BasePage.js';

export class FacturaPage extends BasePage {
    constructor(page) {
        super(page);

        this.pantalla = page.locator('.invoice-screen');
        this.numero = this.pantalla.locator('.invoice-meta__numero');
        this.cliente = this.pantalla.locator('.invoice-client__nombre');
        this.filas = this.pantalla.locator('.invoice-table tbody tr');
        this.total = this.pantalla.locator(
            '.invoice-summary__row--total span:last-child'
        );
        this.botonVolver = this.pantalla.getByRole('button', {
            name: '← Volver a la tienda',
            exact: true,
        });
    }

    async totalNumerico() {
        const texto = await this.total.innerText();
        return Number(texto.replace(/\D/g, ''));
    }

    async volverALaTienda() {
        await this.botonVolver.click();
    }

    async obtenerNumero() {
        const texto = await this.numero.innerText();
        const coincidencia = texto.match(/FACTURA N.º\s*(\d+)/);

        if (!coincidencia) {
            throw new Error(`Número de factura inválido: ${texto}`);
        }

        return coincidencia[1];
    }
}