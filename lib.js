// Amer Karim Electrostatics Lab - Coulomb's law, field, potential and the null point (no DOM)
(function (root) {
  'use strict';

  var COULOMB = 8.99e9;   // N m2 / C2
  var MICRO = 1e-6;       // one microcoulomb in coulombs
  var MM = 1e-3;

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function distance(v, name) {
    return positive(v, name);
  }

  // Coulomb's law: F = k q1 q2 / r^2. Charges in microcoulombs, distance in metres, force in newtons.
  // The answer carries the magnitude and whether the pair pulls together or pushes apart.
  function force(q1Micro, q2Micro, rMetres) {
    var a = real(q1Micro, 'الشحنة الأولى');
    var b = real(q2Micro, 'الشحنة التانية');
    var r = distance(rMetres, 'المسافة');
    if (a === 0 || b === 0) throw new Error('شحنة بصفر مش بتعمل قوة');
    return { magnitude: COULOMB * Math.abs(a * b) * MICRO * MICRO / (r * r), attractive: a * b < 0 };
  }

  // The field of one point charge at a distance. Charge in microcoulombs, distance in metres, N/C.
  function field(qMicro, rMetres) {
    var q = real(qMicro, 'الشحنة');
    var r = distance(rMetres, 'المسافة');
    if (q === 0) throw new Error('شحنة بصفر مش بتعمل مجال');
    return COULOMB * Math.abs(q) * MICRO / (r * r);
  }

  // The potential of one point charge at a distance, signed. Volts.
  function potential(qMicro, rMetres) {
    var q = real(qMicro, 'الشحنة');
    var r = distance(rMetres, 'المسافة');
    return COULOMB * q * MICRO / r;
  }

  // The potential energy of a pair, signed: negative when the pair would fall together. Joules.
  function potentialEnergy(q1Micro, q2Micro, rMetres) {
    var a = real(q1Micro, 'الشحنة الأولى');
    var b = real(q2Micro, 'الشحنة التانية');
    var r = distance(rMetres, 'المسافة');
    return COULOMB * a * b * MICRO * MICRO / r;
  }

  function checkCharges(charges) {
    if (!Array.isArray(charges) || charges.length === 0) throw new Error('لازم شحنة واحدة على الأقل');
    var out = [];
    for (var i = 0; i < charges.length; i++) {
      var c = charges[i] || {};
      out.push({ q: real(c.q, 'الشحنة رقم ' + (i + 1)), x: real(c.x, 'الموضع رقم ' + (i + 1)) });
    }
    return out;
  }

  // The field from several charges sitting on one line, at a point on that line.
  // Positive means it points towards +x. N/C.
  function netFieldOnLine(charges, xMetres) {
    var list = checkCharges(charges);
    var x = real(xMetres, 'النقطة');
    var total = 0;
    for (var i = 0; i < list.length; i++) {
      var dx = x - list[i].x;
      if (dx === 0) throw new Error('النقطة دي على الشحنة رقم ' + (i + 1) + ' نفسها، والمجال عندها مش متعرف');
      var r = Math.abs(dx);
      var e = COULOMB * list[i].q * MICRO / (r * r);
      // a positive charge pushes the field away from itself, a negative one pulls it in
      total += e * (dx > 0 ? 1 : -1);
    }
    return total;
  }

  // The potential from several charges on one line, at a point on that line. Volts, signed.
  function netPotentialOnLine(charges, xMetres) {
    var list = checkCharges(charges);
    var x = real(xMetres, 'النقطة');
    var total = 0;
    for (var i = 0; i < list.length; i++) {
      var r = Math.abs(x - list[i].x);
      if (r === 0) throw new Error('النقطة دي على الشحنة رقم ' + (i + 1) + ' نفسها، والجهد عندها مش متعرف');
      total += COULOMB * list[i].q * MICRO / r;
    }
    return total;
  }

  // Where the field of two charges on a line cancels out. Between them for two of the same sign,
  // outside them on the side of the weaker one for two of opposite signs.
  // Returns the distance from one of the charges, and which one it is measured from.
  function nullPoint(q1Micro, q2Micro, separationM) {
    var a = Math.abs(real(q1Micro, 'الشحنة الأولى'));
    var b = Math.abs(real(q2Micro, 'الشحنة التانية'));
    var d = distance(separationM, 'المسافة بين الشحنتين');
    if (a === 0 || b === 0) throw new Error('شحنة بصفر مش بتعمل مجال');
    var ra = Math.sqrt(a), rb = Math.sqrt(b);
    var same = (q1Micro > 0) === (q2Micro > 0);
    if (same) return { distance: d * ra / (ra + rb), from: 'first', between: true };
    if (a === b) throw new Error('شحنتين متساويتين في المقدار ومتعاكستين، فالمجال مش بيصفّر في أي نقطة على الخط');
    return a < b
      ? { distance: d * ra / (rb - ra), from: 'first', between: false }
      : { distance: d * rb / (ra - rb), from: 'second', between: false };
  }

  // A charge moving between two potentials: W = q (V2 - V1). Charge in microcoulombs, joules.
  function workDone(qMicro, v1Volts, v2Volts) {
    var q = real(qMicro, 'الشحنة');
    return q * MICRO * (real(v2Volts, 'الجهد الثاني') - real(v1Volts, 'الجهد الأول'));
  }

  // The field between two parallel plates, E = V / d. Gap in millimetres, field in V/m.
  function plateField(volts, gapMm) {
    return real(volts, 'فرق الجهد') / (positive(gapMm, 'المسافة بين اللوحين') * MM);
  }

  // The force on a charge sitting in a field. Charge in microcoulombs, newtons.
  function forceInField(qMicro, fieldNC) {
    return real(qMicro, 'الشحنة') * MICRO * real(fieldNC, 'شدة المجال');
  }

  var api = {
    COULOMB: COULOMB,
    MICRO: MICRO,
    force: force,
    field: field,
    potential: potential,
    potentialEnergy: potentialEnergy,
    netFieldOnLine: netFieldOnLine,
    netPotentialOnLine: netPotentialOnLine,
    nullPoint: nullPoint,
    workDone: workDone,
    plateField: plateField,
    forceInField: forceInField
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.ElectrostaticsLab = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);