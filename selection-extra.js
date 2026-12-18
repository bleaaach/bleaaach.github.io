/* Extra selection facets for /products: application scenarios + numeric parsing.
 * Editorial mapping derived from the Seeed Jetson Product Selection Guide's six scenarios.
 */
(function () {
  'use strict';
  var SCENARIOS = [
    ['learning', 'Learning & prototyping'],
    ['vision', 'Edge AI & video analytics'],
    ['industrial', 'Industrial control & automation'],
    ['robotics', 'Robotics & AMR'],
    ['vehicle', 'In-vehicle & outdoor'],
    ['autonomy', 'High-end autonomy & R&D']
  ];

  var FAMILY_SCENES = {
    'classic-j10': ['learning'],
    'classic-j20': ['learning', 'vision'],
    'classic-j40': ['learning', 'vision', 'industrial'],
    'classic-j501': ['vision', 'autonomy'],
    super: ['vision', 'autonomy'],
    'industrial-j20': ['industrial', 'vision'],
    'industrial-j40': ['industrial', 'vehicle'],
    'reserver-j40': ['vision', 'industrial'],
    'reserver-j2032': ['vision', 'industrial', 'vehicle'],
    rugged: ['vehicle', 'industrial'],
    mini: ['robotics', 'vision'],
    'mini-j501': ['robotics', 'vision'],
    'robotics-j40': ['robotics', 'autonomy'],
    'robotics-j501': ['robotics', 'autonomy'],
    'board-j101': ['learning'],
    'board-j202': ['learning', 'vision'],
    'board-j401': ['vision', 'industrial', 'robotics'],
    'board-mini': ['robotics', 'vision'],
    'board-robotics': ['robotics'],
    'board-j501': ['industrial', 'vision'],
    'board-j601': ['autonomy', 'robotics'],
    'board-mini-j501': ['robotics', 'vision'],
    a203: ['learning'], a205: ['learning', 'vision'], a205e: ['learning', 'vision'],
    a603: ['robotics', 'industrial'], a607: ['industrial'], a608: ['vision', 'industrial'],
    'extension-mini': ['robotics'], 'extension-j501': ['industrial']
  };

  function voltageRange(power) {
    if (!power) return null;
    var s = String(power).replace(/[–—]/g, '-').replace(/~/g, '-');
    var m = s.match(/(\d+(?:\.\d+)?)\s*V?\s*-\s*(\d+(?:\.\d+)?)\s*V/i);
    if (m) return { min: Number(m[1]), max: Number(m[2]) };
    m = s.match(/(\d+(?:\.\d+)?)\s*V/i);
    return m ? { min: Number(m[1]), max: Number(m[1]) } : null;
  }
  function tempRange(temp) {
    if (!temp) return null;
    var s = String(temp).replace(/[–—]/g, '-').replace(/~/g, '-');
    var m = s.match(/(-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)\s*(?:°\s*C|℃)/i);
    if (m) return { min: Number(m[1]), max: Number(m[2]) };
    m = s.match(/(-?\d+(?:\.\d+)?)\s*(?:°\s*C|℃)/i);
    return m ? { min: Number(m[1]), max: Number(m[1]) } : null;
  }

  window.SELECTION_EXTRA = { SCENARIOS: SCENARIOS, FAMILY_SCENES: FAMILY_SCENES, voltageRange: voltageRange, tempRange: tempRange };
})();
