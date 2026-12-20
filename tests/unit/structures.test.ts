// Pruebas pendientes de tus estructuras de datos (épica E3).
// Cuando implementes cada una, reemplaza `it.todo` por pruebas reales.
// Criterio de H8.1: al menos 20 pruebas unitarias en verde al final del semestre.

import { describe, expect, it } from 'vitest';
import { DoublyLinkedList } from '../../src/shared/structures/linked-list.js';

describe('DoublyLinkedList (H3.1)', () => {
  it('append y prepend agregan al final y al inicio', () => {
    const list = new DoublyLinkedList<string>();
    list.append('e4');
    list.append('Nf3');
    list.prepend('d4');

    expect(list.size).toBe(3);
    expect(list.toArray()).toEqual(['d4', 'e4', 'Nf3']);
  });

  it('removeAt elimina por posición y reconecta los vecinos', () => {
    const list = new DoublyLinkedList<string>();
    list.append('e4');
    list.append('e5');
    list.append('Nf3');

    expect(list.removeAt(1)).toBe('e5');
    expect(list.size).toBe(2);
    expect(list.toArray()).toEqual(['e4', 'Nf3']);
  });

  it('toArray recorre de inicio a fin', () => {
    const list = new DoublyLinkedList<number>();
    expect(list.toArray()).toEqual([]);

    list.append(1);
    list.append(2);
    expect(list.toArray()).toEqual([1, 2]);
  });
});

describe('Queue (H3.3)', () => {
  it.todo('dequeue devuelve en el mismo orden en que entraron (FIFO)');
  it.todo('dequeue es O(1) con 100.000 elementos');
});

describe('HashTable (H3.4)', () => {
  it.todo('set y get guardan y recuperan por clave');
  it.todo('resuelve colisiones sin perder datos');
  it.todo('crece (rehash) al superar el factor de carga');
  it.todo('busca en tiempo constante promedio con 10.000 claves');
});
import { Queue } from '../../src/shared/structures/queue.js';

describe('Queue (H3.3)', () => {
  it('dequeue devuelve en el mismo orden en que entraron (FIFO)', () => {
    const cola = new Queue<string>();
    cola.enqueue('turno-1');
    cola.enqueue('turno-2');
    cola.enqueue('turno-3');

    // Deben salir en el mismo orden en que entraron.
    expect(cola.dequeue()).toBe('turno-1');
    expect(cola.dequeue()).toBe('turno-2');
    expect(cola.dequeue()).toBe('turno-3');
    expect(cola.dequeue()).toBeUndefined();
  });

  it('dequeue es O(1) con 100.000 elementos', () => {
    const cola = new Queue<number>();
    const total = 100_000;

    // Metemos 100 mil y luego sacamos 100 mil; con shift() esto tardaría mucho.
    for (let i = 0; i < total; i++) cola.enqueue(i);
    for (let i = 0; i < total; i++) expect(cola.dequeue()).toBe(i);

    expect(cola.size).toBe(0);
  });
});