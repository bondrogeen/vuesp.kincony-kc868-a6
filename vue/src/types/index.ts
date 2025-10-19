import type { IMessageSettings, IStateApp, IStateWebSocket, IStateWebSocketStore, IStateMain, TypeConstMessage, IPackage } from 'vuesp-components/types';

export type * from 'vuesp-components/types';

export enum KEYS {
  INIT = 'INIT',
  SETTINGS = 'SETTINGS',
  INFO = 'INFO',
  PING = 'PING',
  SCAN = 'SCAN',
  PROGRESS = 'PROGRESS',
  FILES = 'FILES',
  REBOOT = 'REBOOT',
  PINS = 'PINS',
  PORT = 'PORT',
  DEVICE = 'DEVICE',
  DALLAS = 'DALLAS',
  MODBUS = 'MODBUS',
  MODBUS_SETTING = 'MODBUS_SETTING',
}

export interface IMessageDevice {
  key?: number;
  command: number;
  input: number;
  output: number;
  dac1: number;
  dac2: number;
  temp: number;
  adc1: number;
  adc2: number;
  adc3: number;
  adc4: number;
  now: number;
}

export interface IMessageModBus {
  key?: number;
  command: number;
  size: number;
  empty: number;
  data: number[];
}

interface IKeyMessageModBus {
  key: 'MODBUS';
  object?: IMessageModBus | Partial<IMessageModBus>;
}
interface IKeyMessageDevice {
  key: 'DEVICE';
  object?: IMessageDevice | Partial<IMessageDevice>;
}

export type TypeMessage = (TypeConstMessage & {}) | IKeyMessageDevice | IKeyMessageModBus;

type TypeMessageMap = { [K in TypeMessage['key']]: Extract<TypeMessage, { key: K }>['object'] };

export type TypeSend = <K extends keyof TypeMessageMap>(key: K, object?: TypeMessageMap[K]) => void;

export interface IMyMessageSettings extends IMessageSettings {
  EthIp?: [];
  EthSubnet?: [];
  EthGateway?: [];
  EthDns?: [];
}

export interface IMyIStateMain extends IStateMain {
  device: IMessageDevice;
  dallas: any;
  modbus: IMessageModBus;
}

export interface IStoreApp extends IStateApp {
  dialogInfo: boolean;
  pkg: IPackage;
}
export interface IStoreWebSocket extends IStateWebSocket {}

export interface IStoreWebSocketStore extends IStateWebSocketStore {
  settings: IMyMessageSettings;
  main: IMyIStateMain;
}
