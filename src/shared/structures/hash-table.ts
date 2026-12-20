// Historia H3.4 · Tabla hash con manejo de colisiones. Escríbela a mano.
// NO uses Map ni objetos como diccionario por dentro: el punto es construir la tuya.
//
// Pasos sugeridos:
//   1. Un arreglo de "cubetas" (buckets) de tamaño fijo, por ejemplo 64.
//   2. Una función hash que convierta la clave (texto) en un índice de ese arreglo.
//   3. Colisiones por encadenamiento: cada cubeta guarda una lista de pares [clave, valor].
//   4. Cuando el factor de carga (elementos / cubetas) pase de 0.75, duplica el arreglo
//      y reubica todo (rehash).
//
// Criterio de aceptación: búsqueda en tiempo constante promedio con 10.000 registros.

// Un par clave-valor guardado dentro de una casilla de la tabla.
type Entrada<K, V> = {
  clave: K;
  valor: V;
};

// Tabla hash hecha a mano con manejo de colisiones por encadenamiento.
export class HashTable<K, V> {
  private buckets: Entrada<K, V>[][];
  private cantidad = 0;
  private readonly factorCargaMax = 0.75;

  constructor(capacidadInicial = 16) {
    this.buckets = Array.from({ length: capacidadInicial }, () => []);
  }

  // Convierte la clave en un índice válido dentro de `buckets`.
  private indice(clave: K, tamano = this.buckets.length): number {
    const texto = String(clave);
    let hash = 2166136261; // Base sencilla tipo FNV-1a para repartir bien.

    for (let i = 0; i < texto.length; i++) {
      hash ^= texto.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    return (hash >>> 0) % tamano;
  }

  // Guarda o actualiza el valor de una clave.
  set(clave: K, valor: V): void {
    if ((this.cantidad + 1) / this.buckets.length > this.factorCargaMax) {
      this.rehash();
    }

    const idx = this.indice(clave);
    const bucket = this.buckets[idx];

    // Si la clave ya existe, actualizamos su valor sin duplicar.
    for (const entrada of bucket) {
      if (entrada.clave === clave) {
        entrada.valor = valor;
        return;
      }
    }

    bucket.push({ clave, valor });
    this.cantidad++;
  }

  // Busca y devuelve el valor de una clave (o undefined si no está).
  get(clave: K): V | undefined {
    const idx = this.indice(clave);
    const bucket = this.buckets[idx];

    for (const entrada of bucket) {
      if (entrada.clave === clave) {
        return entrada.valor;
      }
    }

    return undefined;
  }

  has(clave: K): boolean {
    return this.get(clave) !== undefined;
  }

  delete(clave: K): boolean {
    const idx = this.indice(clave);
    const bucket = this.buckets[idx];

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].clave === clave) {
        bucket.splice(i, 1);
        this.cantidad--;
        return true;
      }
    }

    return false;
  }

  get size(): number {
    return this.cantidad;
  }

  // Duplica la tabla y vuelve a calcular índices para evitar colisiones largas.
  private rehash(): void {
    const anterior = this.buckets;
    const nuevaCapacidad = anterior.length * 2;
    this.buckets = Array.from({ length: nuevaCapacidad }, () => []);
    this.cantidad = 0;

    for (const bucket of anterior) {
      for (const entrada of bucket) {
        this.set(entrada.clave, entrada.valor);
      }
    }
  }
}