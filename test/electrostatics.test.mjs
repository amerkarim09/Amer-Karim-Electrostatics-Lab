import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const E = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("Coulomb's law between two charges", () => {
  close(E.force(2, 3, 0.1).magnitude, 5.394, 1e-9, "2 and 3 microcoulombs ten centimetres apart");
  assert.equal(E.force(2, 3, 0.1).attractive, false, "two positive charges push apart");
  assert.equal(E.force(2, -3, 0.1).attractive, true, "opposite charges pull together");
  close(E.force(2, -3, 0.1).magnitude, 5.394, 1e-9, "the same size either way");
  close(E.force(1, 1, 0.2).magnitude, 0.22475, 1e-6, "1 and 1 at twenty centimetres");
  assert.throws(() => E.force(0, 3, 0.1), /بصفر/);
  assert.throws(() => E.force(2, 3, 0), /أكبر من صفر/);
});

test("the field and the potential of one charge", () => {
  close(E.field(1, 0.5), 35960, 1e-6, "one microcoulomb at half a metre");
  close(E.field(-1, 0.5), 35960, 1e-6, "the sign does not change the strength");
  close(E.potential(1, 0.5), 17980, 1e-6, "and the potential is positive");
  close(E.potential(-1, 0.5), -17980, 1e-6, "and negative for a negative charge");
  close(E.field(1, 0.25) / E.field(1, 0.5), 4, 1e-9, "halving the distance quadruples the field");
  assert.throws(() => E.field(0, 0.5), /بصفر/);
});

test("the potential energy of a pair", () => {
  close(E.potentialEnergy(2, 3, 0.1), 0.5394, 1e-9, "like charges store energy");
  close(E.potentialEnergy(2, -3, 0.1), -0.5394, 1e-9, "unlike charges sit lower than infinity");
  close(E.potentialEnergy(1, 1, 0.2), 0.04495, 1e-12, "1 and 1 at twenty centimetres");
  assert.throws(() => E.potentialEnergy(1, 1, 0), /أكبر من صفر/);
});

test("the field from several charges on one line", () => {
  const dipole = [{ q: 1, x: 0 }, { q: -1, x: 0.2 }];
  close(E.netFieldOnLine(dipole, 0.1), 1.798e6, 1, "both halves push the same way at the midpoint");
  close(E.netFieldOnLine([{ q: 2, x: 0 }], 0.1), 1.798e6, 1, "one charge alone");
  close(E.netFieldOnLine([{ q: 1, x: 0 }, { q: 1, x: 0.2 }], 0.1), 0, 1e-6, "two like charges cancel at the midpoint");
  assert.throws(() => E.netFieldOnLine(dipole, 0), /على الشحنة رقم 1 نفسها/);
  assert.throws(() => E.netFieldOnLine([], 0.1), /شحنة واحدة على الأقل/);
});

test("the potential from several charges, and the null point", () => {
  const dipole = [{ q: 1, x: 0 }, { q: -1, x: 0.2 }];
  close(E.netPotentialOnLine(dipole, 0.1), 0, 1e-9, "the midpoint of a dipole is at zero potential");
  close(E.netPotentialOnLine([{ q: 1, x: 0 }], 0.5), 17980, 1e-6, "one charge on its own");
  const between = E.nullPoint(1, 4, 0.3);
  assert.equal(between.between, true, "two like charges cancel between them");
  assert.equal(between.from, "first");
  close(between.distance, 0.1, 1e-12, "one microcoulomb against four, ten centimetres from the weaker");
  const outside = E.nullPoint(1, -4, 0.3);
  assert.equal(outside.between, false, "opposite charges cancel outside the pair");
  close(outside.distance, 0.3, 1e-12, "thirty centimetres beyond the weaker one");
  assert.throws(() => E.nullPoint(1, -1, 0.3), /مش بيصفّر/);
});

test("the field between plates, the force on a charge, and the work of moving it", () => {
  close(E.plateField(100, 20), 5000, 1e-9, "a hundred volts across twenty millimetres");
  close(E.forceInField(1, 5000), 5e-3, 1e-12, "one microcoulomb in that field");
  close(E.workDone(2, 100, 300), 4e-4, 1e-15, "two microcoulombs moved up two hundred volts");
  close(E.workDone(-2, 300, 100), 4e-4, 1e-15, "a negative charge the other way does the same work");
  close(E.workDone(2, 100, 100), 0, 1e-15, "no change in potential, no work");
  assert.throws(() => E.plateField(100, 0), /أكبر من صفر/);
});