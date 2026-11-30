export function clienteDeEntorno() {
  const { CLIENTE_CORREO, CLIENTE_CONTRASENNA } = process.env;
  if (!CLIENTE_CORREO || !CLIENTE_CONTRASENNA) {
    throw new Error('Faltan CLIENTE_CORREO y CLIENTE_CONTRASENNA en el archivo .env');
  }
  return { correo: CLIENTE_CORREO, contrasenna: CLIENTE_CONTRASENNA };
}

export function adminDeEntorno() {
  const correo = process.env.ADMIN_CORREO;
  const contrasenna = process.env.ADMIN_CONTRASENNA;

  if (!correo || !contrasenna) {
    throw new Error(
      'Configurá ADMIN_CORREO y ADMIN_CONTRASENNA en el .env.'
    );
  }

  return { correo, contrasenna };
}