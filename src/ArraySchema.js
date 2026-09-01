import Schema from './Schema.js';

class ArraySchema extends Schema {
  sizeof(len) {
    return this.addPredicate(
      'sizeof',
      (v) => v === undefined || v === null || v.length === Math.max(0, len),
    );
  }

  static getTypePredicate() {
    return (v) => v === undefined || v === null || Array.isArray(v);
  }

  static getRequiredPredicate() {
    return (v) => v !== undefined && v !== null;
  }
}

export default ArraySchema;
