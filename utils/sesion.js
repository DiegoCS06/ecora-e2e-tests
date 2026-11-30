// Inicia sesión por la API y deja la sesión guardada en el navegador, igual que lo hace la app.
// Sirve como precondición rápida; el login por pantalla se prueba aparte (ACC-03).
export const credenciales = {
  cliente: {
    correo: process.env.CLIENTE_CORREO,
    contrasenna: process.env.CLIENTE_CONTRASENNA,
  },
  admin: {
    correo: process.env.ADMIN_CORREO,
    contrasenna: process.env.ADMIN_CONTRASENNA,
  },
};

export async function iniciarSesionPorApi(page, { correo, contrasenna }) {
  await page.goto('/');

  const respuesta = await page.request.post('/api/usuarios/iniciar-sesion', {
    data: { correo, contrasenna },
  });
  if (!respuesta.ok()) {
    throw new Error(`No se pudo iniciar sesión como ${correo} (status ${respuesta.status()})`);
  }
  const { token, usuario } = await respuesta.json();

  await page.evaluate(
    ({ token, usuario }) => {
      localStorage.setItem(
        'ecoraSesion',
        JSON.stringify({
          id: usuario.id,
          nombre: usuario.nombre,
          correo: usuario.correo,
          rol: usuario.rol,
        }),
      );
      localStorage.setItem('ecoraToken', token);
    },
    { token, usuario },
  );

  await page.reload();
  return usuario;
}
