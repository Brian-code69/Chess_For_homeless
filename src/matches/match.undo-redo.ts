import { Stack } from '../shared/structures/stack.js';

export class UndoRedoHistory<T> {
  private undoStack = new Stack<T>();
  private redoStack = new Stack<T>();

  record(state: T): void {
    this.undoStack.push(state);
    this.redoStack.clear();
  }

  undo(currentState: T): T | undefined {
    const previous = this.undoStack.pop();
    if (previous === undefined) return undefined;
    this.redoStack.push(currentState);
    return previous;
  }

  redo(currentState: T): T | undefined {
    const next = this.redoStack.pop();
    if (next === undefined) return undefined;
    this.undoStack.push(currentState);
    return next;
  }
}
export function bindUndoRedoShortcuts(handlers: {
  onUndo: () => void;
  onRedo: () => void;
}): () => void {
  const onKeyDown = (event: KeyboardEvent) => {
    const hasModifier = event.ctrlKey || event.metaKey;
    if (!hasModifier) return;

    const key = event.key.toLowerCase();
    if (key === 'z' && !event.shiftKey) {
      event.preventDefault();
      handlers.onUndo();
    } else if (key === 'y' || (key === 'z' && event.shiftKey)) {
      event.preventDefault();
      handlers.onRedo();
    }
  };

  window.addEventListener('keydown', onKeyDown);
  return () => window.removeEventListener('keydown', onKeyDown);
}