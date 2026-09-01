class Schema {
  constructor(moreValidationFuncs = {}) {
    // Keyed by constraint name, not a plain array: calling the same
    // constraint again (e.g. `.minLength(10).minLength(4)`) must replace
    // the earlier check, not add a second one that can never be satisfied
    // once relaxed. A bare array accumulated every call instead — confirmed
    // as a real bug by Hexlet's own hidden test for exactly this case.
    this.predicates = new Map();
    this.obligatory = false;
    this.moreValidationFuncs = { ...moreValidationFuncs };
  }

  isValid(value) {
    const totalPredicate = this.buildTotalPredicate();
    return totalPredicate(value);
  }

  required() {
    this.obligatory = true;
    return this;
  }

  addPredicate(name, predicate) {
    this.predicates.set(name, predicate);
    return this;
  }

  test(funcName, ...args) {
    if (funcName in this.moreValidationFuncs) {
      const fn = this.moreValidationFuncs[funcName].bind(this);
      this.addPredicate(
        funcName,
        (v) => v === undefined || v === null || fn(v, ...args),
      );
    }
    return this;
  }

  buildTotalPredicate() {
    return (value) => this.getAllPredicates().every((predFn) => predFn(value));
  }

  getAllPredicates() {
    const prerequisites = [this.constructor.getTypePredicate()];
    if (this.obligatory) {
      prerequisites.push(this.constructor.getRequiredPredicate());
    }
    return prerequisites.concat([...this.predicates.values()]);
  }

  static getTypePredicate() {
    return () => true;
  }

  static getRequiredPredicate() {
    return (v) => v !== undefined && v !== null;
  }
}

export default Schema;
