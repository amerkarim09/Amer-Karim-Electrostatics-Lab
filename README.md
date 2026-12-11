# Amer Karim - Electrostatics Lab

The electrostatic work that is easy to get wrong, as a working page: the point where the field of two
charges cancels, the potential energy stored in a pair of charges, and the work needed to move a charge
between two potentials. The plain Coulomb and field formulas are kept only as a short recap, because
they have a fuller page of their own.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The null point**, first, because it is the question students actually lose marks on: where the field
  of two charges cancels, between them for two of the same sign and outside the pair on the weaker side
  for two of opposite signs, with the distance and which charge it is measured from. Two equal and
  opposite charges are refused, because along that line the field never reaches zero.
- **The potential energy of a pair**: `U = k q1 q2 / r`, negative for opposite charges, with the kind of
  force and its size beside it.
- **The work of moving a charge**: the potential of a fixed charge at two distances, then
  `W = q (V2 - V1)`, so the answer is positive whichever direction a negative charge is pushed uphill.
- **A short recap** of the Coulomb force, the field and the potential of one charge, with a link to
  [Amer-Karim-Electricity-Calculator](https://amerkarim996.github.io/Amer-Karim-Electricity-Calculator/)
  for the full treatment of fields and potentials from several charges.
- Refusals: a charge of zero where a field or a force is wanted, a distance of zero or less, and a point
  placed exactly on a charge, where the field and the potential are not defined.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/electrostatics.test.mjs` - the suite.

## License

MIT, Amer Karim.