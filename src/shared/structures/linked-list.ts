// Historia H3.1 · Lista doblemente enlazada. Escríbela a mano (sin IA que la genere).
// Cada nodo conoce a su anterior y a su siguiente. Úsala para el historial o la
// secuencia de tu producto (ej.: cola de reproducción, historial de un paciente).
//
// Pista: guarda referencias a `head` (primero) y `tail` (último) y un contador.
// Completa los métodos y activa las pruebas en tests/unit/structures.test.ts.

type DoublyNode<T> = {
  value: T;
  next: DoublyNode<T> | null;
  prev: DoublyNode<T> | null;
};

export class DoublyLinkedList<T> {
  #head: DoublyNode<T> | null = null;
  #tail: DoublyNode<T> | null = null;
  #size = 0;

  append(value: T): void {
    const node: DoublyNode<T> = { value, next: null, prev: this.#tail };

    if (this.#tail === null) {
      this.#head = node;
      this.#tail = node;
    } else {
      this.#tail.next = node;
      this.#tail = node;
    }

    this.#size++;
  }

  prepend(value: T): void {
    const node: DoublyNode<T> = { value, next: this.#head, prev: null };

    if (this.#head === null) {
      this.#head = node;
      this.#tail = node;
    } else {
      this.#head.prev = node;
      this.#head = node;
    }

    this.#size++;
  }

  removeAt(index: number): T | undefined {
    if (index < 0 || index >= this.#size || this.#head === null) {
      return undefined;
    }

    let current: DoublyNode<T> | null = this.#head;
    for (let i = 0; i < index; i++) {
      current = current?.next ?? null;
    }

    if (current === null) {
      return undefined;
    }

    const value = current.value;

    if (current.prev !== null) {
      current.prev.next = current.next;
    } else {
      this.#head = current.next;
    }

    if (current.next !== null) {
      current.next.prev = current.prev;
    } else {
      this.#tail = current.prev;
    }

    this.#size--;
    return value;
  }

  get size(): number {
    return this.#size;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.#head;

    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }

    return result;
  }
}