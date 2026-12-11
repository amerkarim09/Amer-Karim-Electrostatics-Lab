# Amer Karim - Electrostatics Lab

The electrostatics part of the Thanawiya physics course as a working page: Coulomb's law between two
charges, the field and the potential of a charge at a distance, the field and potential from two
charges sitting on one line, the point where their field cancels, and the field between two plates
with the force on a charge and the work of moving it.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Coulomb's law**: `F = k q1 q2 / r^2` with the charges in microcoulombs, the magnitude and whether
  the pair pulls together or pushes apart, and the potential energy of the pair beside it.
- **One charge at a distance**: the field `k q / r^2` in N/C and the potential `k q / r` in volts,
  both signed where the sign matters.
- **Two charges on a line**: the field at a point added as vectors with its direction (`+x` or `-x`),
  and the potential at the same point added as plain numbers. The midpoint of a dipole comes out at
  exactly zero potential, which is the check that the signs are being handled.
- **The null point**: where the field of two charges cancels, between them for two of the same sign and
  outside the pair on the weaker side for two of opposite signs, with the distance and which charge it
  is measured from. Two equal and opposite charges are refused, because along that line the field never
  reaches zero.
- **Between the plates**: `E = V / d` with the gap in millimetres, the force `q E` on a charge sitting
  there, and the work `q (V2 - V1)` of moving it between two potentials, which is positive whichever
  direction a negative charge takes uphill.
- Refusals: a charge of zero where a field or a force is wanted, a distance of zero or less, and a
  point placed exactly on a charge, where the field and the potential are not defined.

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