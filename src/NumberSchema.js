import Schema from './Schema.js';

class NumberSchema extends Schema {
  positive() {
    return this.addPredicate('positive', (v) => v === undefined || v === null || v > 0);
  }

  range(lower, upper = Number.POSITIVE_INFINITY) {
    return this.addPredicate(
      'range',
      (v) => v === undefined || v === null || (lower <= v && v <= upper),
    );
  }

  static getTypePredicate() {
    return (v) => v === undefined || v === null || typeof v === 'number';
  }

  static getRequiredPredicate() {
    return (v) => v !== undefined && v !== null;
  }
}

export default NumberSchema;
