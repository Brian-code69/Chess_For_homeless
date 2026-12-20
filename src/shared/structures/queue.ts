// Historia H3.3 · Cola (FIFO) o cola de prioridad. Escríbela a mano.
// Úsala para procesar trabajo en orden: pedidos, turnos, notificaciones.
//
// Reto: que `dequeue` sea O(1). Pista: un arreglo con `shift()` NO es O(1).
// Si tu producto necesita prioridad, implementa un montículo (heap) binario.

// Un "vagón" de la fila: guarda el dato y apunta al que viene detrás.
type NodoCola<T> = {
  dato: T;
  siguiente: NodoCola<T> | null;
};

// Cola FIFO (el primero que entra es el primero que sale).
// Usamos nodos enlazados para que sacar el primero sea rápido (O(1)) incluso con 100.000 datos.
export class Queue<T> {
  private primero: NodoCola<T> | null = null;
  private ultimo: NodoCola<T> | null = null;
  private cantidad = 0;

  // Mete un elemento al final de la fila.
  enqueue(value: T): void {
    const nuevo: NodoCola<T> = { dato: value, siguiente: null };

    if (!this.ultimo) {
      // Si la fila estaba vacía, este es el primero y el último a la vez.
      this.primero = nuevo;
      this.ultimo = nuevo;
    } else {
      // Lo pegamos detrás del último y movemos el puntero "ultimo".
      this.ultimo.siguiente = nuevo;
      this.ultimo = nuevo;
    }

    this.cantidad++;
  }

  // Saca y devuelve el primero de la fila (o undefined si está vacía).
  dequeue(): T | undefined {
    if (!this.primero) return undefined;

    const dato = this.primero.dato;
    this.primero = this.primero.siguiente;

    // Si ya no queda nadie, también limpiamos "ultimo".
    if (!this.primero) {
      this.ultimo = null;
    }

    this.cantidad--;
    return dato;
  }

  // Mira quién va primero sin sacarlo.
  peek(): T | undefined {
    return this.primero?.dato;
  }

  get size(): number {
    return this.cantidad;
  }

  get isEmpty(): boolean {
    return this.cantidad === 0;
  }

  // Vacía toda la fila de un golpe.
  clear(): void {
    this.primero = null;
    this.ultimo = null;
    this.cantidad = 0;
  }
}