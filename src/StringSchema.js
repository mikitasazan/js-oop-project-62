import Schema from './Schema.js';

class StringSchema extends Schema {
  contains(str) {
    // Each call adds an independent required substring — `.contains('a')
    // .contains('b')` must require both, per the repo's own test ("double
    // contains") — so this is keyed uniquely per call, unlike minLength
    // below which replaces on repeat.
    return this.addPredicate(
      Symbol('contains'),
      (v) => v === undefined || v === null || v.includes(str),
    );
  }

  minLength(len = 0) {
    return this.addPredicate(
      'minLength',
      (v) => v === undefined || v === null || v.length >= Math.max(0, len),
    );
  }

  static getTypePredicate() {
    return (v) => v === undefined || v === null || typeof v === 'string';
  }

  static getRequiredPredicate() {
    return (v) => v !== undefined && v !== null && v !== '';
  }
}

export default StringSchema;
