/* Detailed I/O catalogue for the products selector.
 *
 * Source of truth: Seeed OSHW-Jetson-Series datasheets and the Seeed Jetson
 * wiki hardware-interface guides, both mirrored in the local knowledge base.
 * Counts are physical connectors/ports on the carrier board, so they are more
 * precise than the aggregate `ports` object in products-data.js (which sums
 * module capability lanes in some SKUs).
 *
 * Entry format: [key, count, spec, version, tags?]
 *   key     — IO_TYPES key (drives the filter + icon)
 *   count   — physical ports (0 entries are dropped)
 *   spec    — short qualifier shown after the type name (standard, connector, role)
 *   version — facet value used by the version filter:
 *             HDMI 1.4/2.0/2.1 · DP 1.2/1.4 · Ethernet 1G/2.5G/10G · USB-A 2.0/3.0/3.1/3.2
 *   tags    — extra filter keys for shared connectors (e.g. one DB9 carrying
 *             RS-232/422/485 matches all three RS filters)
 */

const IO_GROUPS = [
  { id: 'display', label: 'Display' },
  { id: 'usb', label: 'USB' },
  { id: 'network', label: 'Network' },
  { id: 'camera', label: 'Camera' },
  { id: 'serial', label: 'Serial & fieldbus' },
  { id: 'expansion', label: 'Storage & expansion' },
  { id: 'system', label: 'GPIO, audio & system' },
];

const IO_TYPES = {
  hdmi: { label: 'HDMI', group: 'display', icon: 'ph-monitor' },
  dp: { label: 'DisplayPort', group: 'display', icon: 'ph-monitor' },
  usbA: { label: 'USB-A', group: 'usb', icon: 'ph-usb' },
  usbC: { label: 'USB-C', group: 'usb', icon: 'ph-usb' },
  usbM: { label: 'Micro USB', group: 'usb', icon: 'ph-usb' },
  usbZ: { label: 'USB ZIF', group: 'usb', icon: 'ph-usb' },
  eth: { label: 'Ethernet', group: 'network', icon: 'ph-ethernet' },
  poe: { label: 'PoE header', group: 'network', icon: 'ph-plug' },
  csi: { label: 'MIPI CSI-2', group: 'camera', icon: 'ph-camera' },
  gmsl: { label: 'GMSL2', group: 'camera', icon: 'ph-camera' },
  can: { label: 'CAN', group: 'serial', icon: 'ph-network' },
  rs232: { label: 'RS-232', group: 'serial', icon: 'ph-plug' },
  rs485: { label: 'RS-485', group: 'serial', icon: 'ph-plug' },
  uart: { label: 'UART', group: 'serial', icon: 'ph-plug' },
  m2m: { label: 'M.2 Key M', group: 'expansion', icon: 'ph-hard-drive' },
  m2e: { label: 'M.2 Key E', group: 'expansion', icon: 'ph-wifi-high' },
  m2b: { label: 'M.2 Key B', group: 'expansion', icon: 'ph-cell-signal' },
  mpcie: { label: 'mini-PCIe', group: 'expansion', icon: 'ph-hard-drive' },
  sata: { label: 'SATA', group: 'expansion', icon: 'ph-hard-drive' },
  pcie: { label: 'PCIe slot', group: 'expansion', icon: 'ph-hard-drive' },
  sd: { label: 'microSD', group: 'expansion', icon: 'ph-sd-card' },
  sim: { label: 'Nano SIM', group: 'expansion', icon: 'ph-sim-card' },
  gpio: { label: 'GPIO', group: 'system', icon: 'ph-circuitry' },
  i2c: { label: 'I²C', group: 'system', icon: 'ph-circuitry' },
  spi: { label: 'SPI', group: 'system', icon: 'ph-circuitry' },
  i2s: { label: 'I²S', group: 'system', icon: 'ph-speaker-high' },
  audio: { label: 'Audio', group: 'system', icon: 'ph-speaker-high' },
  fan: { label: 'Fan header', group: 'system', icon: 'ph-fan' },
  rtc: { label: 'RTC', group: 'system', icon: 'ph-clock' },
  tpm: { label: 'TPM', group: 'system', icon: 'ph-shield-check' },
};

/* Version facets exposed as chips once a filter row is enabled. */
const IO_FACETS = {
  hdmi: { label: 'HDMI version', values: ['1.4', '2.0', '2.1'] },
  dp: { label: 'DP version', values: ['1.2', '1.4'] },
  eth: { label: 'Speed', values: ['1G', '2.5G', '10G'] },
  usbA: { label: 'USB version', values: ['2.0', '3.0', '3.1', '3.2'] },
};

const IO_SPECS = {
  /* reComputer J101 / J1010 */
  'j101': [
    ['hdmi', 1, '2.0 Type A', '2.0'],
    ['usbA', 1, '3.0', '3.0'],
    ['usbA', 2, '2.0', '2.0'],
    ['usbC', 1, '2.0 device / recovery', ''],
    ['usbC', 1, '2.0 power input', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['csi', 2, '2-lane 15-pin', ''],
    ['m2e', 1, '2230 Wi-Fi / BT', ''],
    ['gpio', 1, '40-pin expansion header', ''],
    ['poe', 1, 'PoE header', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, 'coin cell', ''],
  ],

  /* reComputer J202 / J1020 v2 / J20 series */
  'j202': [
    ['hdmi', 1, '2.0 Type A', '2.0'],
    ['dp', 1, '1.2 (stacked with HDMI)', '1.2'],
    ['usbA', 4, '3.0 (2× dual-stacked)', '3.0'],
    ['usbC', 1, '2.0 device / recovery', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['csi', 2, '2-lane 15-pin', ''],
    ['can', 1, 'CAN header', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi / BT', ''],
    ['gpio', 1, '40-pin expansion header', ''],
    ['uart', 1, '12-pin control & UART', ''],
    ['poe', 1, 'PoE header', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, 'coin cell + 2-pin', ''],
  ],

  /* reComputer J301 / J401 carrier */
  'j401': [
    ['hdmi', 1, '2.1 Type A', '2.1'],
    ['usbA', 4, '3.2, 10Gbps', '3.2'],
    ['usbC', 1, '2.0 device / recovery', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['csi', 2, '2-lane 15-pin', ''],
    ['can', 1, 'CAN header', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi / BT', ''],
    ['gpio', 1, '40-pin expansion header', ''],
    ['uart', 1, '12-pin control & UART', ''],
    ['poe', 1, 'PoE header', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, 'coin cell + 2-pin', ''],
  ],

  /* reComputer J401B (B variant carrier) */
  'j401b': [
    ['hdmi', 1, '2.1 Type A', '2.1'],
    ['usbA', 2, '3.2, 10Gbps', '3.2'],
    ['usbZ', 1, '3.0 extension port', '3.0'],
    ['usbC', 1, '2.0 device / recovery', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['csi', 2, '2-lane 15-pin', ''],
    ['can', 1, 'CAN header', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['mpcie', 1, 'LTE module', ''],
    ['gpio', 1, '40-pin expansion header', ''],
    ['uart', 1, '12-pin control & UART', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, 'coin cell + 2-pin', ''],
  ],

  /* reComputer Industrial J20 */
  'ind-j20': [
    ['hdmi', 1, '2.0 Type A', '2.0'],
    ['usbA', 3, '3.2 Gen1', '3.2'],
    ['usbC', 2, '2.0 device + debug UART', ''],
    ['eth', 1, 'GbE, PoE PSE 802.3af', '1G'],
    ['csi', 2, '2-lane 15-pin', ''],
    ['can', 1, 'CAN-FD, 5Mbps isolated', ''],
    ['rs485', 1, 'DB9 (RS-232/422/485)', '', ['rs232', 'rs485']],
    ['gpio', 1, '4× DI + 4× DO', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2b', 1, '3042/3052 4G/5G', ''],
    ['mpcie', 1, 'LoRaWAN / 4G', ''],
    ['uart', 1, 'control & UART header', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
    ['tpm', 1, 'TPM 2.0', ''],
  ],

  /* reComputer Industrial J30/J40 */
  'ind-j40': [
    ['hdmi', 1, '2.0 Type A', '2.0'],
    ['usbA', 3, '3.2 Gen1', '3.2'],
    ['usbC', 2, '2.0 device + debug UART', ''],
    ['eth', 1, 'GbE, PoE PSE 802.3af', '1G'],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['csi', 2, '2-lane 15-pin', ''],
    ['can', 1, 'CAN-FD, 5Mbps isolated', ''],
    ['rs485', 1, 'DB9 (RS-232/422/485)', '', ['rs232', 'rs485']],
    ['gpio', 1, '4× DI + 4× DO', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2b', 1, '3042/3052 4G/5G', ''],
    ['mpcie', 1, 'LoRaWAN / 4G', ''],
    ['uart', 1, 'control & UART header', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
  ],

  /* reServer Industrial J30/J40 */
  'reserver-j40': [
    ['hdmi', 1, '1.4 Type A (4K30)', '1.4'],
    ['usbA', 4, '3.1', '3.1'],
    ['usbC', 2, '2.0 device + debug UART', ''],
    ['eth', 4, 'GbE, PoE PSE 802.3af', '1G'],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['can', 1, 'CAN', ''],
    ['rs485', 1, 'DB9 (RS-232/422/485)', '', ['rs232', 'rs485']],
    ['gpio', 1, '4× DI + 4× DO', ''],
    ['sata', 2, '2.5" bays, SATA III', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2b', 1, '3042/3052 4G/5G', ''],
    ['mpcie', 1, 'LoRaWAN / 4G', ''],
    ['sim', 1, 'nano SIM', ''],
    ['tpm', 1, 'TPM 2.0', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
  ],

  /* reComputer Mini J30/J40 base board */
  'mini': [
    ['dp', 1, '1.4 via USB-C', '1.4'],
    ['usbA', 2, '3.2, 10Gbps', '3.2'],
    ['usbC', 1, '3.2 host / DP', '3.2'],
    ['usbM', 1, '2.0 device', ''],
    ['can', 1, 'JST 4-pin', ''],
    ['m2m', 1, '2242 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['uart', 2, 'JST 4-pin (1 debug)', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, '2-pin', ''],
  ],

  /* reComputer Mini J30/J40 with extension board */
  'mini-ext': [
    ['dp', 1, '1.4 via USB-C', '1.4'],
    ['usbA', 2, '3.2, 10Gbps', '3.2'],
    ['usbA', 4, '3.0, 5Gbps (extension)', '3.0'],
    ['usbC', 1, '3.2 host / DP', '3.2'],
    ['usbM', 1, '2.0 device', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['can', 2, 'JST 4-pin', ''],
    ['m2m', 1, '2242 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['uart', 2, 'JST 4-pin (1 debug)', ''],
    ['i2c', 2, 'JST board', ''],
    ['spi', 1, 'JST 6-pin', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, '2-pin', ''],
  ],

  /* reComputer Super J30/J40 */
  'super': [
    ['hdmi', 1, '2.1 Type A', '2.1'],
    ['usbA', 4, '3.2, 5Gbps', '3.2'],
    ['usbC', 1, '2.0 device / debug', ''],
    ['eth', 2, 'GbE RJ45', '1G'],
    ['csi', 4, '2-lane 15-pin', ''],
    ['can', 1, '4-pin header', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['mpcie', 1, 'LTE 4G', ''],
    ['gpio', 1, '40-pin expansion header', ''],
    ['uart', 1, '12-pin control & UART', ''],
    ['fan', 2, '5V + 12V PWM', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
  ],

  /* reComputer Robotics J30/J40 */
  'robotics-j40': [
    ['dp', 1, '1.4 via USB-C', '1.4'],
    ['usbA', 6, '3.2, 5Gbps', '3.2'],
    ['usbC', 1, '3.2 host / DP', '3.2'],
    ['usbC', 1, '2.0 device / debug', ''],
    ['eth', 2, 'GbE RJ45', '1G'],
    ['can', 5, '2× CAN0 (XT30) + 3× CAN1', ''],
    ['uart', 1, '4-pin GH 1.25', ''],
    ['i2c', 2, '4-pin GH 1.25', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['m2b', 1, '5G module', ''],
    ['fan', 2, '5V + 12V PWM', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
  ],

  /* reComputer Robotics J30/J40 with GMSL extension board */
  'robotics-j40-gmsl': [
    ['dp', 1, '1.4 via USB-C', '1.4'],
    ['usbA', 6, '3.2, 5Gbps', '3.2'],
    ['usbC', 1, '3.2 host / DP', '3.2'],
    ['usbC', 1, '2.0 device / debug', ''],
    ['eth', 2, 'GbE RJ45', '1G'],
    ['gmsl', 4, '1× 4-in-1 mini-Fakra (MAX96712)', ''],
    ['can', 5, '2× CAN0 (XT30) + 3× CAN1', ''],
    ['uart', 1, '4-pin GH 1.25', ''],
    ['i2c', 2, '4-pin GH 1.25', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['m2b', 1, '5G module', ''],
    ['fan', 2, '5V + 12V PWM', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
  ],

  /* reComputer Rugged J30/J40 */
  'rugged': [
    ['hdmi', 1, '2.1 Type A', '2.1'],
    ['usbA', 4, '3.0, 5Gbps (waterproof)', '3.0'],
    ['usbC', 1, '3.0 recovery', '3.0'],
    ['usbC', 1, '2.0 debug', ''],
    ['eth', 4, 'GbE, PoE PSE (M12)', '1G'],
    ['eth', 1, 'GbE (M12)', '1G'],
    ['can', 2, 'CAN (M12)', ''],
    ['rs485', 1, 'RS-232/422/485 (M12)', '', ['rs232', 'rs485']],
    ['gpio', 1, 'DI / DO (M12)', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['m2b', 1, '5G module', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
  ],

  /* reComputer Robotics J501 */
  'robotics-j501': [
    ['hdmi', 1, '2.1 Type A', '2.1'],
    ['usbA', 3, '3.0 / 3.1, 5Gbps', '3.1'],
    ['usbC', 1, '3.0 device', '3.0'],
    ['usbC', 1, '2.0 debug', ''],
    ['eth', 1, '10GbE RJ45', '10G'],
    ['eth', 4, 'GbE RJ45', '1G'],
    ['can', 4, 'CAN-FD, terminal block', ''],
    ['gmsl', 8, '2× mini-Fakra (optional board)', ''],
    ['gpio', 1, '4× DI + 4× DO', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['m2b', 1, '5G module', ''],
    ['sim', 1, 'nano SIM', ''],
    ['fan', 1, '12V PWM', ''],
    ['rtc', 1, 'socket', ''],
  ],

  /* reComputer Classic J501 */
  'classic-j501': [
    ['dp', 1, 'DP (DP-to-HDMI cable included)', ''],
    ['eth', 1, '10GbE RJ45', '10G'],
    ['usbA', 4, '3.2', '3.2'],
    ['usbC', 1, '3.0 power', '3.0'],
    ['usbC', 1, '3.0 recovery', '3.0'],
    ['usbM', 1, '2.0 debug', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['gpio', 1, '40-pin (I²C/I²S/SPI/UART/GPIO/CAN)', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, '2-pin', ''],
  ],

  /* A203 V2 carrier */
  'a203': [
    ['hdmi', 1, 'Type A', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['usbA', 2, '3.0', '3.0'],
    ['usbM', 1, '2.0 Micro-B', ''],
    ['usbZ', 1, '3.0 ZIF 20-pin', '3.0'],
    ['csi', 1, 'CSI camera connector', ''],
    ['m2m', 1, '2242 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['gpio', 1, '14-pin + 40-pin headers', ''],
    ['sd', 1, 'microSD slot', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, '2-pin', ''],
  ],

  /* A205 carrier */
  'a205': [
    ['hdmi', 2, '2.0 Type A', '2.0'],
    ['eth', 2, 'GbE RJ45', '1G'],
    ['usbA', 4, '3.0', '3.0'],
    ['usbC', 1, '2.0', ''],
    ['csi', 6, 'CSI camera connectors', ''],
    ['sata', 5, 'SATA III', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['fan', 3, '1× 5V + 2× 12V/5V', ''],
    ['rtc', 1, 'coin cell', ''],
  ],

  /* A205E carrier */
  'a205e': [
    ['hdmi', 2, '2.0 Type A', '2.0'],
    ['eth', 2, 'GbE RJ45', '1G'],
    ['usbA', 4, '3.0', '3.0'],
    ['usbC', 1, '2.0', ''],
    ['csi', 1, '2×60 camera connector', ''],
    ['can', 1, 'CAN', ''],
    ['rs485', 1, 'RS-485', ''],
    ['rs232', 1, 'RS-232', ''],
    ['i2c', 2, '3.3V I/O', ''],
    ['spi', 1, '3.3V level', ''],
    ['m2m', 1, 'NVMe SSD', ''],
    ['fan', 1, '5V PWM', ''],
  ],

  /* A603 carrier */
  'a603': [
    ['hdmi', 1, 'Type A', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['usbA', 2, '3.0', '3.0'],
    ['usbZ', 1, '3.0 ZIF 20-pin', '3.0'],
    ['usbM', 1, '2.0 Micro-AB', ''],
    ['csi', 1, 'CSI camera connector', ''],
    ['can', 1, 'CAN', ''],
    ['i2c', 2, '3.3V I/O', ''],
    ['gpio', 1, '6× GPIO', ''],
    ['uart', 1, 'UART', ''],
    ['spi', 2, 'SPI', ''],
    ['m2m', 1, '2242 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, 'coin cell', ''],
  ],

  /* A607 carrier */
  'a607': [
    ['hdmi', 1, 'Type A', ''],
    ['eth', 2, 'GbE RJ45', '1G'],
    ['usbA', 4, '3.0, integrated 2.0', '3.0'],
    ['usbC', 1, '2.0 + 3.0', '3.0'],
    ['csi', 1, '120-pin camera expansion', ''],
    ['can', 1, 'CAN', ''],
    ['rs485', 1, 'RS-485', ''],
    ['rs232', 1, 'RS-232', ''],
    ['i2c', 2, '3.3V I/O', ''],
    ['spi', 1, '3.3V level', ''],
    ['audio', 1, '3.5mm jack', ''],
    ['m2m', 1, 'NVMe SSD', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 1, 'socket', ''],
  ],

  /* A608 carrier */
  'a608': [
    ['dp', 1, 'DisplayPort', ''],
    ['eth', 2, 'GbE RJ45', '1G'],
    ['usbA', 4, '3.2, integrated 2.0', '3.2'],
    ['usbC', 1, '2.0 + 3.2', '3.2'],
    ['csi', 2, '4-lane camera connectors', ''],
    ['can', 1, 'CAN-FD', ''],
    ['i2c', 2, 'I²C', ''],
    ['spi', 1, 'SPI', ''],
    ['uart', 2, 'UART', ''],
    ['gpio', 1, '7× 3.3V IO', ''],
    ['audio', 1, 'audio jack', ''],
    ['m2m', 1, 'NVMe SSD', ''],
    ['m2b', 1, 'Wi-Fi module', ''],
    ['m2e', 1, '4G/5G module', ''],
    ['fan', 1, '5V PWM', ''],
  ],

  /* reServer Industrial J501 carrier */
  'board-j501': [
    ['hdmi', 1, '2.1 Type A (8K30)', '2.1'],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['eth', 1, '10GbE RJ45', '10G'],
    ['usbA', 3, '3.1', '3.1'],
    ['usbC', 1, '3.1 host', '3.1'],
    ['usbC', 1, '2.0 device', ''],
    ['csi', 2, '8-lane camera expansion', ''],
    ['can', 1, 'CAN', ''],
    ['gpio', 1, '4× DI + 4× DO', ''],
    ['m2m', 1, '2280 NVMe (PCIe 4.0)', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['m2b', 1, '3042/3052 4G/5G', ''],
    ['mpcie', 1, 'LoRaWAN / 4G', ''],
    ['pcie', 1, 'PCIe slot', ''],
    ['sata', 2, 'SATA III 6Gbps', ''],
    ['sim', 1, 'nano SIM', ''],
    ['tpm', 1, 'TPM 2.0', ''],
    ['fan', 1, '5V PWM', ''],
    ['rtc', 2, 'socket + 2-pin', ''],
  ],

  /* reServer Industrial J501 GMSL extension board */
  'extension-j501': [
    ['gmsl', 8, 'MAX96724 deserializer', ''],
  ],

  /* reComputer Mini J501 + carrier with GMSL bundle */
  'mini-j501': [
    ['hdmi', 1, '2.1 Type A', '2.1'],
    ['usbA', 2, '3.2, 10Gbps', '3.2'],
    ['usbC', 1, '3.0 recovery', '3.0'],
    ['usbC', 1, '2.0 debug', ''],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['can', 2, 'JST 4-pin', ''],
    ['rs485', 1, 'JST 4-pin', ''],
    ['i2s', 1, 'JST 6-pin', ''],
    ['gmsl', 8, '2× mini-Fakra', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['fan', 1, '12V PWM', ''],
    ['rtc', 1, '2-pin', ''],
  ],

  /* reComputer J601 carrier */
  'board-j601': [
    ['hdmi', 1, '2.1 Type A', '2.1'],
    ['eth', 4, '10GbE RJ45 (3 on T4000)', '10G'],
    ['usbA', 4, '3.2, 10Gbps', '3.2'],
    ['usbC', 1, '3.0 recovery', '3.0'],
    ['usbC', 1, '2.0 debug', ''],
    ['can', 4, 'JST (2 on T4000)', ''],
    ['rs485', 1, 'JST 4-pin', ''],
    ['rs232', 1, 'DB9 (RS-232/422/485)', '', ['rs485']],
    ['i2s', 1, 'JST', ''],
    ['i2c', 1, 'JST', ''],
    ['gpio', 1, '4× GPI + 4× GPO', ''],
    ['audio', 1, 'MIC + line out', ''],
    ['gmsl', 8, '2× mini-Fakra', ''],
    ['m2m', 1, '2280 NVMe', ''],
    ['m2e', 1, '2230 Wi-Fi', ''],
    ['m2b', 1, '4G/5G module', ''],
    ['fan', 1, '12V PWM', ''],
    ['rtc', 1, '2-pin', ''],
  ],

  /* reServer J2032 */
  'reserver-j2032': [
    ['hdmi', 1, '2.0', '2.0'],
    ['dp', 1, 'DisplayPort', ''],
    ['eth', 1, '2.5GbE RJ45', '2.5G'],
    ['eth', 1, 'GbE RJ45', '1G'],
    ['usbA', 2, '3.1 Gen2', '3.1'],
    ['usbC', 1, 'USB Type-C for module', ''],
    ['m2b', 1, '5G/4G module', ''],
    ['mpcie', 1, 'LoRa / wireless', ''],
    ['sata', 2, '2.5"/3.5" bays (SATA III)', ''],
    ['fan', 2, 'heatsink + bottom fan', ''],
    ['rtc', 1, 'battery installed', ''],
  ],

  /* reComputer Mini extension board (standalone) */
  'extension-mini': [
    ['eth', 1, 'GbE RJ45', '1G'],
    ['usbA', 4, '3.0, 5Gbps', '3.0'],
    ['can', 2, 'JST 4-pin', ''],
    ['i2c', 2, 'JST board', ''],
    ['spi', 1, 'JST 6-pin', ''],
    ['fan', 1, '5V PWM', ''],
  ],
};

/* Products whose board differs from the family default. */
const IO_SPEC_BY_PRODUCT = {
  C: 'j101', CBC: 'j101',
  D: 'j202', AN: 'j202', AO: 'j202', E: 'j202', AJ: 'j202', CBD: 'j202',
  H: 'j401b', AB: 'j401b', I: 'j401b', I2: 'j401b',
  Q: 'mini-ext', R: 'mini-ext',
  W: 'robotics-j40-gmsl', AI: 'robotics-j40-gmsl', X: 'robotics-j40-gmsl', X2: 'robotics-j40-gmsl',
};

const IO_SPEC_BY_FAMILY = {
  'classic-j20': 'j202',
  'classic-j40': 'j401',
  'industrial-j20': 'ind-j20',
  'industrial-j40': 'ind-j40',
  'reserver-j40': 'reserver-j40',
  'mini': 'mini',
  'super': 'super',
  'robotics-j40': 'robotics-j40',
  'rugged': 'rugged',
  'robotics-j501': 'robotics-j501',
  'classic-j501': 'classic-j501',
  'board-j202': 'j202',
  'board-j401': 'j401',
  'board-mini': 'mini',
  'board-robotics': 'robotics-j40',
  'board-j501': 'board-j501',
  'board-mini-j501': 'mini-j501',
  'board-j601': 'board-j601',
  'mini-j501': 'mini-j501',
  'extension-mini': 'extension-mini',
  'extension-j501': 'extension-j501',
  'reserver-j2032': 'reserver-j2032',
  'a203': 'a203',
  'a205': 'a205',
  'a205e': 'a205e',
  'a603': 'a603',
  'a607': 'a607',
  'a608': 'a608',
};

/* Last-resort derivation for a product that has no curated spec yet: use the
   aggregate `ports` object so the row still renders something truthful. */
function ioDerive(p) {
  const out = [];
  const ports = p.ports || {};
  const display = String(p.display || '');
  const hdmiV = (display.match(/HDMI\s*([\d.]+)/i) || [])[1] || '';
  const dpV = (display.match(/\bDP\s*([\d.]+)/i) || [])[1] || '';
  if (ports.hdmi) out.push(['hdmi', ports.hdmi, hdmiV ? 'Type A' : '', hdmiV]);
  if (/DP|DisplayPort/i.test(display)) out.push(['dp', 1, '', dpV]);
  if (ports.usb) out.push(['usbA', ports.usb, 'aggregate port count', '']);
  if (ports.usbC) out.push(['usbC', 1, '', '']);
  if (ports.mipi) out.push(['csi', ports.mipi, '', '']);
  if (ports.can) out.push(['can', ports.can, '', '']);
  if (ports.m2) out.push(['m2m', ports.m2, '', '']);
  if (ports.eth) out.push(['eth', ports.eth, 'GbE', '1G']);
  if (ports.rtc) out.push(['rtc', 1, '', '']);
  return out;
}

const IO_CACHE = new Map();

function ioSpecId(p) {
  return IO_SPEC_BY_PRODUCT[p.id] || IO_SPEC_BY_FAMILY[p.famId] || '';
}

/* Normalized entries for one product: [{k, n, s, v, tags}] */
function ioForProduct(p) {
  const hit = IO_CACHE.get(p.id);
  if (hit) return hit;
  const id = ioSpecId(p);
  const raw = (id && IO_SPECS[id]) || ioDerive(p);
  const list = raw
    .filter(r => r[1] > 0)
    .map(r => ({ k: r[0], n: r[1], s: r[2] || '', v: r[3] || '', tags: r[4] || null }));
  IO_CACHE.set(p.id, list);
  return list;
}

function ioEntryMatches(e, key) {
  return e.k === key || (e.tags && e.tags.indexOf(key) !== -1);
}

/* Entries of a product matching a filter key, optionally narrowed by version. */
function ioEntries(p, key, version) {
  return ioForProduct(p).filter(e => ioEntryMatches(e, key) && (!version || e.v === version));
}

function ioCount(p, key, version) {
  return ioEntries(p, key, version).reduce((n, e) => n + e.n, 0);
}

function ioTypeLabel(key) {
  return IO_TYPES[key] ? IO_TYPES[key].label : key;
}

function ioVersionLabel(key, v) {
  if (!v) return '';
  if (key === 'eth') return { '1G': '1GbE', '2.5G': '2.5GbE', '10G': '10GbE' }[v] || v;
  return v;
}

/* Compact chip copy: "2× HDMI 2.1" / "4× USB-A 3.2" / "10GbE". */
function ioRole(e) {
  if (e.k !== 'usbC' && e.k !== 'usbM') return '';
  const s = e.s || '';
  const parts = [];
  if (/host/i.test(s)) parts.push(/DP/i.test(s) ? 'host/DP' : 'host');
  if (/device/i.test(s)) parts.push('device');
  if (/recovery/i.test(s)) parts.push('recovery');
  if (/debug/i.test(s)) parts.push('debug');
  if (!parts.length && /power/i.test(s)) parts.push('power');
  return parts.join('/');
}
function ioChip(e) {
  const label = ioTypeLabel(e.k);
  const n = e.n > 1 ? e.n + '× ' : '';
  if (e.k === 'eth') return n + (ioVersionLabel('eth', e.v) || 'GbE');
  const v = e.v ? ' ' + e.v : '';
  const role = ioRole(e);
  return n + label + v + (role ? ' · ' + role : '');
}

/* Chip list with duplicate key+version entries summed (detail view keeps the
   individual connectors and their connector-specific specifications). */
function ioChipList(p) {
  const byKey = new Map();
  for (const e of ioForProduct(p)) {
    const id = e.k + '|' + e.v;
    const cur = byKey.get(id);
    if (cur) cur.n += e.n;
    else byKey.set(id, { k: e.k, n: e.n, s: e.s, v: e.v, tags: e.tags });
  }
  return Array.from(byKey.values());
}

/* Full copy for detail rows: "1× HDMI — 2.1 Type A". */
function ioSpecText(e) {
  const label = ioTypeLabel(e.k);
  if (!e.s || e.s.toLowerCase() === label.toLowerCase()) return '';
  return e.s;
}
function ioLine(e) {
  const spec = ioSpecText(e);
  return `${e.n}× ${ioTypeLabel(e.k)}${spec ? ' — ' + spec : ''}`;
}

/* Qualifier for one entry with the version folded in, so the copy never reads
   "GbE RJ45" when the port is 2.5GbE or "Type A" when it is HDMI 1.4.
   Ethernet keeps the connector and gains the speed; HDMI/DP keep the version
   the curated spec already carries and only prepend it when it is missing. */
function ioDetail(e) {
  const label = ioTypeLabel(e.k) || e.k;
  const ver = ioVersionLabel(e.k, e.v);
  let spec = ioSpecText(e);
  if (e.k === 'dp' && /^DP\s*\(/i.test(spec)) spec = spec.replace(/^DP\s*/i, '');
  if (!spec) return ver;
  if (e.k === 'eth') {
    if (!ver || new RegExp('^' + ver, 'i').test(spec)) return spec;
    const rest = spec.replace(/^GbE[,\s]*/i, '');
    return rest ? ver + (/^PoE/i.test(rest) ? ', ' : ' ') + rest : ver;
  }
  if (ver && spec.toLowerCase().indexOf(ver.toLowerCase()) === -1) return ver + ' ' + spec;
  return spec;
}

/* Detail copy for one entry: "1× Ethernet — 2.5GbE RJ45". */
function ioRowText(e) {
  const d = ioDetail(e);
  return `${e.n}× ${ioTypeLabel(e.k) || e.k}${d ? ' — ' + d : ''}`;
}

/* Compact display line for the whole board: "1× HDMI 2.1 Type A · 1× DisplayPort 1.4". */
function ioDisplayText(p) {
  const rows = ioForProduct(p).filter((e) => e.k === 'hdmi' || e.k === 'dp');
  if (!rows.length) return '';
  return rows
    .map((e) => {
      const d = ioDetail(e);
      return `${e.n}× ${ioTypeLabel(e.k) || e.k}${d ? ' ' + d : ''}`;
    })
    .join(' · ');
}

function ioFullList(p) {
  return ioForProduct(p).map(ioLine).join(' · ');
}


/* Exposed to the selector UI (classic-script consumers + React island). */
window.IO_GROUPS = IO_GROUPS;
window.IO_TYPES = IO_TYPES;
window.IO_FACETS = IO_FACETS;
window.IO_SPECS = IO_SPECS;
window.ioForProduct = ioForProduct;
window.ioCount = ioCount;
window.ioChip = ioChip;
window.ioChipList = ioChipList;
window.ioLine = ioLine;
window.ioDetail = ioDetail;
window.ioRowText = ioRowText;
window.ioDisplayText = ioDisplayText;
window.ioTypeLabel = ioTypeLabel;
window.ioVersionLabel = ioVersionLabel;
window.ioSpecText = ioSpecText;
