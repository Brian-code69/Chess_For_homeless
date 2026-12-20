// Historia H5.2 · Log de operaciones con descriptores de archivo (Unidad 3).
//
// Tu tarea: implementar un log "append-only" (solo se agrega al final) donde cada
// operación de escritura de la API (crear, editar, borrar) deja una línea JSON.
// Guárdalo en la carpeta data/ (por ejemplo data/operaciones.log): está en .gitignore y,
// dentro de Docker, es la carpeta donde la aplicación tiene permiso de escritura.
//
// Reglas de la historia:
//   1. Abre el archivo UNA vez con `open` de 'node:fs/promises' en modo 'a' (append).
//      Eso te devuelve un FileHandle: el descriptor de archivo que el sistema operativo
//      te prestó. Imprime `handle.fd` para ver su número.
//   2. Escribe cada operación con `handle.write(...)`.
//   3. Ciérralo con `handle.close()` cuando el servidor se apague (ver H6.1 en src/app/server.ts).
//      Un descriptor que no se cierra es un recurso que el sistema no recupera.
//
// En la defensa te preguntarán: ¿qué es un descriptor?, ¿por qué hay que cerrarlo?,
// ¿qué pasa si el proceso muere sin cerrarlo?

import { mkdir, open, type FileHandle } from 'node:fs/promises';
import { dirname } from 'node:path';

export type OperationLogEntry = {
  action: string;
  entity: string;
  detail?: string;
};

export class OperationLog {
  private handle: FileHandle | null = null;
  private readonly filePath: string;

  constructor(filePath = 'data/operaciones.log') {
    this.filePath = filePath;
  }

  async init(): Promise<void> {
    if (this.handle) return;

    await mkdir(dirname(this.filePath), { recursive: true });
    const handle = await open(this.filePath, 'a');
    this.handle = handle;
    console.log(`[operation-log] descriptor abierto fd=${handle.fd} en ${this.filePath}`);
  }

  async append(entry: OperationLogEntry): Promise<void> {
    if (!this.handle) {
      await this.init();
    }

    const line = JSON.stringify({
      timestamp: new Date().toISOString(),
      ...entry,
    }) + '\n';

    await this.handle!.write(line, undefined, 'utf8');
  }

  async close(): Promise<void> {
    if (!this.handle) return;

    const current = this.handle;
    this.handle = null;
    await current.close();
  }
}