/* Selection & comparison data — module specs, series/audience mapping,
   application recommendations, FAQ and NVIDIA lifecycle reference.
   Source: Seeed "NVIDIA Jetson Comparison" guide (2026) + NVIDIA published
   module specifications. Super TOPS are mode-dependent (see footnote). */
(function () {
  'use strict';

  // id must match MODULES keys in ProductsApp: {key, mem} identifies a SKU.
  // topsStd / topsSuper: AI performance (TOPS INT8; Thor in FP4 sparse TFLOPS).
  var MODULE_SPECS = [
    { key: 'nano', mem: 4,   name: 'Jetson Nano 4GB', topsStd: 0.47, topsSuper: null,
      gpu: '128-core Maxwell', cpu: '4-core Cortex-A57', bw: '25.6 GB/s', power: '5W / 10W' },
    { key: 'tx2_nx', mem: 8, name: 'Jetson TX2 NX', topsStd: 1.33, topsSuper: null,
      gpu: '256-core Pascal', cpu: '6-core Denver 2 + Cortex-A57', bw: '51.2 GB/s', power: '7.5W / 15W' },
    { key: 'xavier_nx', mem: 8, name: 'Jetson Xavier NX 8GB', topsStd: 21, topsSuper: null,
      gpu: '384 CUDA / 48 Tensor Cores', cpu: '6-core Carmel', bw: '51.2 GB/s', power: '10W / 15W / 20W' },
    { key: 'xavier_nx', mem: 16, name: 'Jetson Xavier NX 16GB', topsStd: 21, topsSuper: null,
      gpu: '384 CUDA / 48 Tensor Cores', cpu: '6-core Carmel', bw: '51.2 GB/s', power: '10W / 15W / 20W' },
    { key: 'orin_nano', mem: 4, name: 'Orin Nano 4GB', topsStd: 20, topsSuper: 34,
      gpu: '512 CUDA / 16 Tensor Cores', cpu: '6-core Cortex-A78AE', bw: '34 GB/s', power: '7W / 10W',
      bwSuper: '51 GB/s', powerSuper: '7W / 10W / 25W' },
    { key: 'orin_nano', mem: 8, name: 'Orin Nano 8GB', topsStd: 40, topsSuper: 67,
      gpu: '1024 CUDA / 32 Tensor Cores', cpu: '6-core Cortex-A78AE', bw: '68 GB/s', power: '7W / 15W',
      bwSuper: '102 GB/s', powerSuper: '10W / 15W / 25W' },
    { key: 'orin_nx', mem: 8, name: 'Orin NX 8GB', topsStd: 70, topsSuper: 117,
      gpu: '1024 CUDA / 32 Tensor Cores', cpu: '6-core Cortex-A78AE', bw: '102.4 GB/s', power: '10W / 15W / 20W',
      bwSuper: '102 GB/s', powerSuper: '10W / 15W / 20W / 40W' },
    { key: 'orin_nx', mem: 16, name: 'Orin NX 16GB', topsStd: 100, topsSuper: 157,
      gpu: '1024 CUDA / 32 Tensor Cores', cpu: '8-core Cortex-A78AE', bw: '102.4 GB/s', power: '10W / 15W / 25W',
      bwSuper: '102 GB/s', powerSuper: '10W / 15W / 25W / 40W' },
    { key: 'agx_orin', mem: 32, name: 'AGX Orin 32GB', topsStd: 200, topsSuper: null,
      gpu: '1792 CUDA / 56 Tensor Cores', cpu: '8-core Cortex-A78AE', bw: '204.8 GB/s', power: '15W / 40W' },
    { key: 'agx_orin', mem: 64, name: 'AGX Orin 64GB', topsStd: 275, topsSuper: null,
      gpu: '2048 CUDA / 64 Tensor Cores', cpu: '12-core Cortex-A78AE', bw: '204.8 GB/s', power: '15W / 60W' },
    { key: 'agx_thor', mem: 64, name: 'Jetson T4000', topsStd: 1200, topsSuper: null, precision: 'fp4',
      gpu: '1536-core Blackwell GPU', cpu: '12-core Arm Neoverse-V3AE', bw: '273 GB/s', power: '40–70W' },
    { key: 'agx_thor', mem: 128, name: 'Jetson T5000', topsStd: 2070, topsSuper: null, precision: 'fp4',
      gpu: '2650-core Blackwell GPU', cpu: '14-core Arm Neoverse-V3AE', bw: '273 GB/s', power: '40–130W' },
  ];

  // Human label for a MODULE_SPECS entry (used by cards / compare).
  function moduleLabel(m) {
    return m.name + ' · ' + m.mem + 'GB';
  }

  // famId -> { audience, blurb } — audience: developer | industrial | robotics.
  // Audience taxonomy from the product team (2026-11): Mini J30/J40 is EOL →
  // Robotics bucket (A603 carrier / V2 2027 Q1); reServer J501 & J601 carriers
  // belong to Industrial / Robotics respectively.
  var SERIES = {
    'classic-j10':   { audience: 'developer',  blurb: 'Entry-level edge AI and vision' },
    'classic-j20':   { audience: 'developer',  blurb: 'Entry-level edge AI and vision' },
    'classic-j40':   { audience: 'developer',  blurb: 'General edge AI and vision' },
    'classic-j501':  { audience: 'developer',  blurb: 'General AGX Orin development and PCIe expansion' },
    super:           { audience: 'developer',  blurb: 'Multi-camera vision and higher-performance edge AI' },
    'industrial-j20':{ audience: 'industrial', blurb: 'Industrial vision and automation' },
    'industrial-j40':{ audience: 'industrial', blurb: 'Industrial vision and automation' },
    'reserver-j40':  { audience: 'industrial', blurb: 'NVR and multi-stream video analytics' },
    'reserver-j2032':{ audience: 'industrial', blurb: 'NVR and multi-stream video analytics' },
    rugged:          { audience: 'industrial', blurb: 'Outdoor, vehicle and field deployment' },
    'board-j501':    { audience: 'industrial', blurb: 'reServer Industrial J50 carrier — PoE, SATA, fanless' },
    mini:            { audience: 'robotics',   blurb: 'Compact embedded and mobile-robot systems — EOL, A603 carrier / V2 2027 Q1' },
    'mini-j501':     { audience: 'robotics',   blurb: 'Compact AGX Orin and multi-camera robotics' },
    'robotics-j40':  { audience: 'robotics',   blurb: 'AMR, robotics and multi-camera perception' },
    'robotics-j501': { audience: 'robotics',   blurb: 'Advanced robotics and multi-camera perception' },
    'board-j601':    { audience: 'robotics',   blurb: 'Thor T4000/T5000 carrier — 10GbE, GMSL2 expansion, CAN-FD' },
  };

  // Cooling labels keyed by value (used by cards / filters / compare page).
  var COOLING_LABELS = {
    fanless: 'Fanless passive cooling',
    'fan-active': 'Active fan cooling',
    'fan-header': 'Heatsink + fan header',
  };

  // Carrier-board extras for the compare page (fan / module-included notes).
  // Keyed by carrier `name` in products-data.js.
  var CARRIER_NOTES = {
    'reComputer J101 Carrier Board': { fan: 'Fan connector', moduleIncluded: false },
    'reComputer J202 Carrier Board': { fan: 'RTC / fan header', moduleIncluded: false },
    'A203 V2 Carrier Board': { fan: 'Fan header', moduleIncluded: false },
    'A205 Carrier Board': { fan: 'Verify board revision', moduleIncluded: false },
    'A205E Carrier Board': { fan: 'Fan connector', moduleIncluded: false },
    'reComputer J401 Carrier Board': { fan: 'Fan connector', moduleIncluded: false },
    'reComputer Mini Carrier Board': { fan: 'Varies by extension SKU', moduleIncluded: false },
    'reComputer Robotics J401 Carrier Board': { fan: 'Fan-assisted cooling supported', moduleIncluded: false },
    'A603 Carrier Board': { fan: 'Verify current datasheet', moduleIncluded: false },
    'A607 Carrier Board': { fan: 'Verify current datasheet', moduleIncluded: false },
    'A608 Carrier Board': { fan: 'Verify current datasheet', moduleIncluded: false },
    'reServer Industrial J501 Carrier Board': { fan: 'Fanless system design', moduleIncluded: false },
    'reComputer mini J501 Carrier Board with GMSL Bundle': { fan: '12V fan header', moduleIncluded: false },
    'reComputer J601 Carrier Board': { fan: 'Depends on module configuration', moduleIncluded: false },
  };

  // Section 4 of the guide: application-based recommendations.
  var RECOMMENDATIONS = [
    ['Entry-level edge AI / compact vision', 'Orin Nano + reComputer Classic / Super', 'Memory, camera count, power mode and budget'],
    ['Higher-performance compact AI', 'Orin NX + reComputer Super / Mini', 'Compute, memory bandwidth, CSI and cooling'],
    ['Mobile robots / AMR', 'reComputer Robotics J30/J40 or J501', 'CAN, GMSL2, Ethernet and sensor integration'],
    ['Industrial vision / automation', 'reComputer Industrial / reServer Industrial', 'PoE, DI/DO, serial, CAN, storage and fanless operation'],
    ['Outdoor / vehicle deployment', 'reComputer Rugged J3011 / J4012', 'IP66, M12, PoE, CAN-FD and operating temperature'],
    ['AGX Orin robotics / multi-camera', 'reComputer Robotics J501 or Mini J501 GMSL', 'Memory, isolated CAN-FD and GMSL2'],
    ['Physical AI / advanced robotics', 'Jetson Thor + reComputer Robotics J601', 'T4000/T5000 compute, memory, 10GbE and CAN-FD'],
  ];

  // Section 5: FAQ.
  var FAQ_ITEMS = [
    ['What is the difference between a Jetson module, carrier board and complete system?',
     'A Jetson module provides compute and memory. A carrier board provides physical interfaces for cameras, networking, storage and control. A complete system combines compatible hardware with the enclosure, cooling, storage and power components required for its intended use. The exact contents depend on the selected product or bundle.'],
    ['Which NVIDIA Jetson Orin module should I choose?',
     'Start with model memory requirements, AI workload, concurrent pipelines, sensor count, power budget and thermal design. Orin Nano is a compact entry point for edge AI; Orin NX offers more compute in a compact module; AGX Orin is designed for larger and more concurrent workloads. Benchmark your own model on the intended system before finalizing a design.'],
    ['Does every Orin Nano or Orin NX configuration support Super performance?',
     'No. Published Super figures apply only to supported modules, software, power modes and thermal configurations. Confirm the exact module, system SKU and software support before using a Super performance figure in a design decision.'],
    ['Does a Jetson carrier board include the Jetson module?',
     'Not necessarily. Carrier-board-only products are normally sold without the Jetson module unless the selected bundle explicitly includes one. Check the product configuration and bill of materials before ordering.'],
    ['Which Seeed Jetson system is suitable for multi-camera robotics?',
     'Compare the reComputer Robotics families by camera interface, expansion hardware, Ethernet, CAN/CAN-FD, power and supported drivers. GMSL2 configurations may require an optional expansion board and compatible cameras. Check the exact SKU and camera support list.'],
    ['How do I check JetPack compatibility?',
     'Check the exact Seeed product model against the supported-device list and its Getting Started documentation. JetPack/L4T support can differ between product families, module variants and hardware revisions.'],
    ['Where can I compare all current Seeed Jetson configurations?',
     'Use the Seeed Jetson Product Selection Guide to filter by product type, module, memory, compute, interfaces, JetPack support, expansion, protection rating, input voltage and operating temperature.'],
  ];

  // NVIDIA module lifecycle reference.
  var LIFECYCLE = [
    ['Jetson Nano', 'Through January 2027', 'Existing Nano systems and compatible J101 carrier boards'],
    ['Jetson TX2 NX', 'Through July 2027 (module lifecycle; see NVIDIA notice)', 'J202, A203 V2, A205 / A205E; verify board revision'],
    ['Jetson Xavier NX 8GB / 16GB', 'Through July 2027 (module lifecycle; see NVIDIA notice)', 'Existing compatible carrier boards and software'],
    ['Jetson AGX Xavier 32GB', 'Through July 2027 (module lifecycle; see NVIDIA notice)', 'Existing AGX Xavier systems'],
    ['Jetson AGX Xavier 64GB', 'EOL: January 2025', 'Existing system maintenance'],
    ['Jetson TX2 4GB / 8GB', 'EOL: January 2025', 'Existing system maintenance'],
  ];

  window.MODULE_SPECS = MODULE_SPECS;
  window.moduleLabel = moduleLabel;
  window.SERIES = SERIES;
  window.COOLING_LABELS = COOLING_LABELS;
  window.CARRIER_NOTES = CARRIER_NOTES;
  window.RECOMMENDATIONS = RECOMMENDATIONS;
  window.FAQ_ITEMS = FAQ_ITEMS;
  window.LIFECYCLE = LIFECYCLE;
})();