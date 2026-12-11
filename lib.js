// Amer Karim Isotopes and Atomic Structure - protons, neutrons, electrons, relative atomic mass and the shells (no DOM)
(function (root) {
  'use strict';

  // The first twenty elements, with their symbols, so the notation can be read back as a name.
  var ELEMENTS = [
    { z: 1, symbol: 'H', name: 'الهيدروجين' }, { z: 2, symbol: 'He', name: 'الهيليوم' },
    { z: 3, symbol: 'Li', name: 'الليثيوم' }, { z: 4, symbol: 'Be', name: 'البريليوم' },
    { z: 5, symbol: 'B', name: 'البورون' }, { z: 6, symbol: 'C', name: 'الكربون' },
    { z: 7, symbol: 'N', name: 'النيتروجين' }, { z: 8, symbol: 'O', name: 'الأكسجين' },
    { z: 9, symbol: 'F', name: 'الفلور' }, { z: 10, symbol: 'Ne', name: 'النيون' },
    { z: 11, symbol: 'Na', name: 'الصوديوم' }, { z: 12, symbol: 'Mg', name: 'الماغنسيوم' },
    { z: 13, symbol: 'Al', name: 'الألومنيوم' }, { z: 14, symbol: 'Si', name: 'السيليكون' },
    { z: 15, symbol: 'P', name: 'الفوسفور' }, { z: 16, symbol: 'S', name: 'الكبريت' },
    { z: 17, symbol: 'Cl', name: 'الكلور' }, { z: 18, symbol: 'Ar', name: 'الأرجون' },
    { z: 19, symbol: 'K', name: 'البوتاسيوم' }, { z: 20, symbol: 'Ca', name: 'الكالسيوم' }
  ];

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function count(v, name) {
    var n = real(v, name);
    if (n !== Math.round(n)) throw new Error(name + ' لازم يكون عدد صحيح');
    if (n < 0) throw new Error(name + ' مينفعش يكون سالب');
    return n;
  }
  function tidy(x) { return Math.round(x * 1e6) / 1e6; }

  // The number of each particle in an atom, from its proton number and its mass number.
  function particles(protons, massNumber, charge) {
    var p = count(protons, 'عدد البروتونات');
    var a = count(massNumber, 'العدد الكتلي');
    var q = charge === undefined ? 0 : real(charge, 'الشحنة');
    if (p < 1) throw new Error('عدد البروتونات لازم يكون 1 على الأقل');
    if (a < p) throw new Error('العدد الكتلي لازم يكون أكبر من أو يساوي عدد البروتونات');
    var electrons = p - q;
    if (electrons < 0) throw new Error('الشحنة الموجبة أكبر من عدد البروتونات، فالإلكترونات هتطلع بالسالب');
    return { protons: p, neutrons: a - p, electrons: electrons, massNumber: a, charge: q };
  }

  // The element a proton number belongs to.
  function element(protons) {
    var p = count(protons, 'عدد البروتونات');
    for (var i = 0; i < ELEMENTS.length; i++) if (ELEMENTS[i].z === p) return ELEMENTS[i];
    throw new Error('العنصر رقم ' + p + ' مش في الجدول المحفوظ (أول عشرين عنصر)');
  }

  // The relative atomic mass from the isotopes and how much of each there is.
  // Each entry is {mass, abundance}, and the abundances are percentages that must add up to 100.
  function relativeAtomicMass(isotopes) {
    if (!Array.isArray(isotopes) || isotopes.length === 0) throw new Error('لازم نظير واحد على الأقل');
    var total = 0, sum = 0, i;
    for (i = 0; i < isotopes.length; i++) {
      var e = isotopes[i] || {};
      var m = real(e.mass, 'كتلة النظير رقم ' + (i + 1));
      var a = real(e.abundance, 'وفرة النظير رقم ' + (i + 1));
      if (m <= 0) throw new Error('كتلة النظير لازم تكون أكبر من صفر');
      if (a < 0) throw new Error('الوفرة مينفعش تكون سالبة');
      total += m * a;
      sum += a;
    }
    if (Math.abs(sum - 100) > 1e-6) throw new Error('الوفرة لازم تجمع 100%، وهي بتجمع ' + tidy(sum) + '%');
    return tidy(total / 100);
  }

  // The shell arrangement the course uses: two in the first shell, then eight, then eight, then two.
  function shells(electrons) {
    var e = count(electrons, 'عدد الإلكترونات');
    if (e > 20) throw new Error('الترتيب المحفوظ بيغطي 20 إلكترون على الأكثر');
    var left = e, out = [], capacity = [2, 8, 8, 2];
    for (var i = 0; i < capacity.length && left > 0; i++) {
      var put = Math.min(capacity[i], left);
      out.push(put);
      left -= put;
    }
    if (left > 0) throw new Error('فضل ' + left + ' إلكترون من غير مكان');
    return out;
  }

  // The number of electrons in the outer shell, which is the group number for the main groups.
  function outerElectrons(electrons) {
    var s = shells(electrons);
    return s[s.length - 1];
  }

  // The number of filled shells is the period.
  function period(electrons) {
    return shells(electrons).length;
  }

  var api = {
    ELEMENTS: ELEMENTS,
    particles: particles,
    element: element,
    relativeAtomicMass: relativeAtomicMass,
    shells: shells,
    outerElectrons: outerElectrons,
    period: period
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Isotopes = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);