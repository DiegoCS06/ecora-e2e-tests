export function clienteDeEntorno() {
  const { CLIENTE_CORREO, CLIENTE_CONTRASENNA } = process.env;
  if (!CLIENTE_CORREO || !CLIENTE_CONTRASENNA) {
    throw new Error('Faltan CLIENTE_CORREO y CLIENTE_CONTRASENNA en el archivo .env');
  }
  return { correo: CLIENTE_CORREO, contrasenna: CLIENTE_CONTRASENNA };
}