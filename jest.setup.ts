import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder as NodeTextDecoder } from 'util';

global.TextEncoder = TextEncoder;
global.TextDecoder = class TextDecoder implements TextDecoder {
  readonly encoding: string;
  readonly fatal: boolean;
  readonly ignoreBOM: boolean;

  constructor(label: string = 'utf-8', options: TextDecoderOptions = {}) {
    const decoder = new NodeTextDecoder(label, options);
    this.encoding = decoder.encoding;
    this.fatal = decoder.fatal;
    this.ignoreBOM = decoder.ignoreBOM;
    return decoder as unknown as TextDecoder;
  }

  decode(input?: AllowSharedBufferSource | undefined, options?: TextDecodeOptions): string {
    const decoder = new NodeTextDecoder();
    return decoder.decode(input as ArrayBuffer | NodeJS.ArrayBufferView | null, options);
  }
}

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});