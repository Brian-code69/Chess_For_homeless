// Historia H3.1 · Lista doblemente enlazada. Escríbela a mano (sin IA que la genere).
// Cada nodo conoce a su anterior y a su siguiente. Úsala para el historial o la
// secuencia de tu producto (ej.: cola de reproducción, historial de un paciente).
//
// Pista: guarda referencias a `head` (primero) y `tail` (último) y un contador.
// Completa los métodos y activa las pruebas en tests/unit/structures.test.ts.

export class MoveNode<T> {
  value: T;
  next: MoveNode<T> | null = null;
  prev: MoveNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

export class DoublyLinkedList<T> {
  private head: MoveNode<T> | null = null;
  private tail: MoveNode<T> | null = null;
  private count: number = 0;

  append(value: T): void {
    const newNode = new MoveNode<T>(value);

    if (this.tail === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }

    this.count++;
  }

  prepend(value: T): void {
    const newNode = new MoveNode<T>(value);

    if (this.head === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }

    this.count++;
  }

  removeAt(index: number): T | undefined {
    if (index < 0 || index >= this.count) {
      return undefined;
    }

    let current = this.head;
    let currentIndex = 0;

    while (current !== null && currentIndex < index) {
      current = current.next;
      currentIndex++;
    }

    if (current === null) {
      return undefined;
    }

    if (current.prev !== null) {
      current.prev.next = current.next;
    } else {
      this.head = current.next;
    }

    if (current.next !== null) {
      current.next.prev = current.prev;
    } else {
      this.tail = current.prev;
    }

    current.next = null;
    current.prev = null;
    this.count--;

    return current.value;
  }

  get size(): number {
    return this.count;
  }

  toArray(): T[] {
    const values: T[] = [];
    let current = this.head;

    while (current !== null) {
      values.push(current.value);
      current = current.next;
    }

    return values;
  }
}
  

