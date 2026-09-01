import Schema from './Schema.js';

function isObjectOrNull(value) {
  return typeof value === 'object' && !Array.isArray(value);
}

class ObjectSchema extends Schema {
  // prettier-ignore
  shape(obj) {
    const isShapeInvalid = obj === undefined || obj === null || !isObjectOrNull(obj);
    if (isShapeInvalid) return this;

    const shapeProps = Object.entries(obj).filter(([, schema]) => schema instanceof Schema);
    if (shapeProps.length > 0) {
      // Each call merges in another set of field constraints — `.shape({a})
      // .shape({b})` must require both, per the repo's own test ("two
      // shapes") — so this is keyed uniquely per call, unlike a threshold
      // setter like NumberSchema#range which replaces on repeat.
      this.addPredicate(
        Symbol('shape'),
        (v) => v === undefined || v === null
          || shapeProps.every(([key, schema]) => schema.isValid(v[key])),
      );
    }
    return this;
  }

  static getTypePredicate() {
    return (v) => v === undefined || isObjectOrNull(v);
  }

  static getRequiredPredicate() {
    return (v) => v !== undefined && v !== null;
  }
}

export default ObjectSchema;
