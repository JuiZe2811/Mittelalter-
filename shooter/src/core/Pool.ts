/** Einfacher Objekt-Pool, vermeidet GC-Spitzen. */
export class Pool<T> {
  private free: T[] = [];
  constructor(private factory: () => T, private reset?: (o: T) => void, prewarm = 0) {
    for (let i = 0; i < prewarm; i++) this.free.push(factory());
  }
  get(): T { return this.free.pop() ?? this.factory(); }
  release(o: T): void { this.reset?.(o); this.free.push(o); }
  get size(): number { return this.free.length; }
}

/** Ringpuffer fester Größe: überschreibt die ältesten Einträge. */
export class Ring<T> {
  items: T[] = [];
  head = 0;
  constructor(public readonly capacity: number) {}
  push(v: T): T | undefined {
    if (this.items.length < this.capacity) { this.items.push(v); return undefined; }
    const old = this.items[this.head];
    this.items[this.head] = v;
    this.head = (this.head + 1) % this.capacity;
    return old;
  }
}
