import { BasePage } from './BasePage.js';
export class HeaderComponent extends BasePage {
    constructor(page) {
        super(page);
        this.header = page.locator('header.ecora-header');
        this.menuPrincipal = this.header.getByRole('navigation', {
            name:
                'Navegación principal'
        }); this.botonLogin = this.header.getByRole('button', {
            name: 'Iniciar sesión'
        });
        this.botonRegistro = this.header.getByRole('button', {
            name:
                'Registrarse'
        });
        this.saludo = this.header.locator('.ecora-actions__user-name');
        this.botonPedidos = this.header.getByRole('button', {
            name: 'Mis pedidos'
        }); this.botonAdmin = this.header.getByRole('button', {
            name: 'Panel administrativo'
        });
        this.botonLogout = this.header.getByRole('button', {
            name: 'Cerrar sesión'
        });
        this.botonCarrito = this.header.getByRole('button', { name: 'Carrito' });
        this.contadorCarrito = this.header.locator('.ecora-actions__cart-count');
    }
    async irA(nombreEnlace) {
        await this.menuPrincipal.getByRole('link', {
            name: nombreEnlace
        }).click();
    }
}