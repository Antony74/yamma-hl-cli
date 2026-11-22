import { CreateMmParser } from 'yamma-hl-api';
export declare const getUsedHeapMB: () => number;
export declare const getHeapLimitMB: () => number;
export declare const pollMemory: (force?: boolean) => void;
export declare const getPeakMB: () => number;
export declare const createMmParserAndMonitor: CreateMmParser;
