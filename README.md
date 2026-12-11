# Amer Karim - Isotopes and Atomic Structure

The atomic structure chapter of the Thanawiya chemistry course as a working page: the protons, neutrons
and electrons in an atom or an ion, the element a proton number belongs to, the relative atomic mass
worked out from isotope abundances, and the shell arrangement with the outer electrons and the period.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The particles**: neutrons as the mass number minus the proton number, and electrons as the proton
  number minus the charge, so a chloride ion of mass 35 has eighteen electrons and a magnesium ion of
  mass 24 with a charge of plus two has ten. A mass number below the proton number, or a positive charge
  bigger than the proton number, is refused.
- **The element**: the first twenty elements by proton number, with the symbol and the Arabic name.
- **The relative atomic mass**: the sum of each isotope's mass times its abundance, over 100, so chlorine
  with 75 per cent at 35 and 25 per cent at 37 comes out at 35.5. Abundances that do not add up to 100
  are refused with the total they actually come to.
- **The shells**: the arrangement the course uses, two then eight then eight then two, giving sodium
  2, 8, 1 and calcium 2, 8, 8, 2, with more than twenty electrons refused because that is where the
  saved arrangement stops.
- **The outer electrons and the period**: the last shell's count, which is the group number for the main
  groups, and how many shells there are, which is the period.
- Refusals: a non-whole or negative count, a mass number below the proton number, a positive charge
  larger than the proton number, abundances that do not total 100, an isotope mass of zero or less, and
  an element past the twenty saved.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the element table and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/isotopes.test.mjs` - the suite.

## License

MIT, Amer Karim.