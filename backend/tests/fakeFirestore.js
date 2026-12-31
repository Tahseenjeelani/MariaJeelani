import { Readable } from 'node:stream';

function resolveValue(value, previous) {
  const name = value?.constructor?.name;
  if (name === 'ServerTimestampTransform') return new Date();
  if (name === 'NumericIncrementTransform') return (Number(previous) || 0) + value.operand;
  return value;
}

class FakeDocumentSnapshot {
  constructor(id, data) {
    this.id = id;
    this.exists = data !== undefined;
    this._data = data;
  }

  data() {
    return this._data;
  }
}

class FakeDocumentReference {
  constructor(collection, id) {
    this.collection = collection;
    this.id = id;
  }

  async get() {
    return new FakeDocumentSnapshot(this.id, this.collection.store.get(this.id));
  }

  async set(data, options = {}) {
    const previous = this.collection.store.get(this.id) || {};
    const next = options.merge ? { ...previous } : {};
    for (const [key, value] of Object.entries(data)) {
      next[key] = resolveValue(value, previous[key]);
    }
    this.collection.store.set(this.id, next);
  }

  async delete() {
    this.collection.store.delete(this.id);
  }
}

class FakeQuery {
  constructor(collection, options = {}) {
    this.collection = collection;
    this.options = options;
  }

  orderBy(field, direction = 'asc') {
    return new FakeQuery(this.collection, { ...this.options, field, direction });
  }

  limit(value) {
    return new FakeQuery(this.collection, { ...this.options, limit: value });
  }

  startAfter(snapshot) {
    return new FakeQuery(this.collection, { ...this.options, cursor: snapshot.id });
  }

  documents() {
    let entries = [...this.collection.store.entries()];
    if (this.options.field) {
      const direction = this.options.direction === 'desc' ? -1 : 1;
      entries.sort(([, left], [, right]) => {
        const leftDate = left[this.options.field] instanceof Date
          ? left[this.options.field].getTime()
          : 0;
        const rightDate = right[this.options.field] instanceof Date
          ? right[this.options.field].getTime()
          : 0;
        return (leftDate - rightDate) * direction;
      });
    }
    if (this.options.cursor) {
      const index = entries.findIndex(([id]) => id === this.options.cursor);
      entries = index >= 0 ? entries.slice(index + 1) : [];
    }
    if (this.options.limit !== undefined) entries = entries.slice(0, this.options.limit);
    return entries.map(([id, data]) => new FakeDocumentSnapshot(id, data));
  }

  async get() {
    return { docs: this.documents() };
  }

  stream() {
    return Readable.from(this.documents());
  }

  count() {
    const count = this.documents().length;
    return { get: async () => ({ data: () => ({ count }) }) };
  }
}

class FakeCollection {
  constructor(db, name) {
    this.db = db;
    this.name = name;
    if (!db.collections.has(name)) db.collections.set(name, new Map());
  }

  get store() {
    return this.db.collections.get(this.name);
  }

  doc(id) {
    return new FakeDocumentReference(this, id);
  }

  async add(data) {
    const id = `doc-${++this.db.counter}`;
    const record = {};
    for (const [key, value] of Object.entries(data)) record[key] = resolveValue(value);
    this.store.set(id, record);
    return { id };
  }

  orderBy(field, direction) {
    return new FakeQuery(this).orderBy(field, direction);
  }

  count() {
    const count = this.store.size;
    return { get: async () => ({ data: () => ({ count }) }) };
  }
}

export class FakeFirestore {
  constructor() {
    this.collections = new Map();
    this.counter = 0;
  }

  collection(name) {
    return new FakeCollection(this, name);
  }
}
