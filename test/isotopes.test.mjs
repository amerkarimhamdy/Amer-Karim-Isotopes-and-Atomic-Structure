import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const I = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the particles in an atom", () => {
  assert.deepEqual(I.particles(11, 23), { protons: 11, neutrons: 12, electrons: 11, massNumber: 23, charge: 0 });
  assert.deepEqual(I.particles(17, 35, -1), { protons: 17, neutrons: 18, electrons: 18, massNumber: 35, charge: -1 });
  assert.deepEqual(I.particles(12, 24, 2), { protons: 12, neutrons: 12, electrons: 10, massNumber: 24, charge: 2 });
  assert.throws(() => I.particles(11, 10), /أكبر من أو يساوي/);
  assert.throws(() => I.particles(1, 1, 2), /بالسالب/);
  assert.throws(() => I.particles(11.5, 23), /عدد صحيح/);
});

test("the element a proton number belongs to", () => {
  assert.equal(I.element(1).symbol, "H");
  assert.equal(I.element(11).symbol, "Na");
  assert.equal(I.element(20).symbol, "Ca");
  assert.equal(I.element(6).name, "الكربون");
  assert.throws(() => I.element(26), /أول عشرين عنصر/);
});

test("the relative atomic mass from the isotopes", () => {
  close(I.relativeAtomicMass([{ mass: 35, abundance: 75 }, { mass: 37, abundance: 25 }]), 35.5, 1e-9, "chlorine");
  close(I.relativeAtomicMass([{ mass: 63, abundance: 69 }, { mass: 65, abundance: 31 }]), 63.62, 1e-9, "copper");
  close(I.relativeAtomicMass([{ mass: 12, abundance: 98.9 }, { mass: 13, abundance: 1.1 }]), 12.011, 1e-9, "carbon");
  close(I.relativeAtomicMass([{ mass: 4, abundance: 100 }]), 4, 1e-12, "one isotope on its own");
  assert.throws(() => I.relativeAtomicMass([{ mass: 35, abundance: 75 }, { mass: 37, abundance: 20 }]), /لازم تجمع 100/);
  assert.throws(() => I.relativeAtomicMass([]), /نظير واحد على الأقل/);
  assert.throws(() => I.relativeAtomicMass([{ mass: 0, abundance: 100 }]), /أكبر من صفر/);
});

test("the shell arrangement", () => {
  assert.deepEqual(I.shells(11), [2, 8, 1], "sodium");
  assert.deepEqual(I.shells(17), [2, 8, 7], "chlorine");
  assert.deepEqual(I.shells(2), [2], "helium");
  assert.deepEqual(I.shells(20), [2, 8, 8, 2], "calcium");
  assert.deepEqual(I.shells(0), [], "nothing at all");
  assert.throws(() => I.shells(21), /20 إلكترون على الأكثر/);
});

test("the outer electrons and the period", () => {
  assert.equal(I.outerElectrons(11), 1, "sodium sits in group one");
  assert.equal(I.outerElectrons(17), 7, "chlorine in group seven");
  assert.equal(I.outerElectrons(18), 8, "argon has a full outer shell");
  assert.equal(I.period(11), 3, "sodium is in the third period");
  assert.equal(I.period(2), 1);
  assert.equal(I.period(20), 4);
  assert.throws(() => I.outerElectrons(25), /20 إلكترون/);
});