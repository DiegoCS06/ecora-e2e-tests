import { randomUUID } from 'node:crypto';

export function correoUnico(prefijo = 'e2e') {
  return `${prefijo}.${randomUUID()}@example.com`;
}