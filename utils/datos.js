import { readFileSync } from 'node:fs';
export function cargarJson(nombre) {
    return JSON.parse(readFileSync(new URL(`../data/${nombre}`,
        import.meta.url), 'utf-8'));
}
