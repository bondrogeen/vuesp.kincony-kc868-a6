export const functionList = [
  { name: 'Read Coil Status 0x01', type: '', access: 'read', value: 0x01 },
  { name: 'Read Input Status 0x02', type: '', access: 'read', value: 0x02 },
  { name: 'Read Holding Registers 0x03', type: '', access: 'read', value: 0x03 },
  { name: 'Read Input Registers 0x04', type: '', access: 'read', value: 0x04 },
  { name: 'Force Single Coil 0x05', type: '', access: 'write', value: 0x05 },
  { name: 'Preset Single Register 0x06', type: '', access: 'write', value: 0x06 },
  { name: 'Force Multiple Coils 0x0f', type: '', access: 'write', value: 0x0f },
  { name: 'Preset Multiple Registers 0x10', type: '', access: 'write', value: 0x10 },
];

var POLY = 0xa001;
var SEED = 0xffff;
const Calc_CRC = (b: number, crc: number) => {
  crc ^= b & 0xff;
  for (var i = 0; i < 8; i++) {
    var carry = crc & 0x0001;
    crc >>= 1;
    if (carry) crc ^= POLY;
  }
  return crc;
};
export const CRC = (buffer: number[]) => {
  var crc = SEED;
  for (var i = 0; i < buffer.length; i++) {
    crc = Calc_CRC(buffer[i], crc);
  }
  return crc;
};

export const getInt16Bytes = (x: number, revers = false) => {
  const a = x & 255;
  const b = (x >> 8) & 255;
  return revers ? [a, b] : [b, a];
};
export const getBytesInt16 = ([a, b]: [number, number]) => ((a & 0xff) << 8) | (b & 0xff);

export const intToHex = (d: string) => {
  const s = (+d).toString(16);
  return s.length < 2 ? `0${s}` : s;
};
