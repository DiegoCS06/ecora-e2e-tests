import { BasePage } from './BasePage.js';
import { HeaderComponent } from './HeaderComponent.js';

export class AdminPanelPage extends BasePage {
    constructor(page) {
        super(page);

        this.header = new HeaderComponent(page);
        this.panel = page.locator('.admin-panel');
        this.formulario = this.panel.locator('.admin-product-form');
        this.mensaje = this.panel.getByRole('alert');

        this.botonProductos = this.panel.getByRole('button', {
            name: 'Productos',
            exact: true,
        });

        this.botonNuevo = this.panel
            .locator('.admin-heading')
            .getByRole('button', {
                name: 'Registrar producto',
                exact: true,
            });

        this.nombre = this.formulario.getByLabel('Nombre', {
            exact: true,
        });
        this.categoria = this.formulario.getByLabel('Categoría');
        this.precio = this.formulario.getByLabel('Precio');
        this.inventario = this.formulario.getByLabel('Inventario');
        this.imagen = this.formulario.getByLabel('Ruta de imagen');
        this.tallas = this.formulario.getByLabel('Tallas');
        this.descripcion = this.formulario.getByLabel('Descripción');

        this.botonGuardar = this.formulario.getByRole('button', {
            name: 'Registrar producto',
            exact: true,
        });

        this.botonVolver = this.panel.getByRole('button', {
            name: 'Volver a la tienda',
            exact: true,
        });
    }

    async abrir() {
        await this.header.botonAdmin.click();
        await this.botonProductos.click();
    }

    filaProducto(nombre) {
        return this.panel.locator('.admin-table tbody tr').filter({
            has: this.page.getByText(nombre, { exact: true }),
        });
    }

    async registrar(producto) {
        await this.botonNuevo.click();

        await this.nombre.fill(producto.nombre);
        await this.categoria.fill(producto.categoria);
        await this.precio.fill(String(producto.precio));
        await this.inventario.fill(String(producto.inventario));
        await this.imagen.fill(producto.imagen);
        await this.tallas.fill(producto.tallas.join(', '));
        await this.descripcion.fill(producto.descripcion);

        await this.botonGuardar.click();
    }

    async volverALaTienda() {
        await this.botonVolver.click();
    }
}