"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createMmParserAndMonitor = exports.getPeakMB = exports.pollMemory = exports.getHeapLimitMB = exports.getUsedHeapMB = void 0;
const v8_1 = require("v8");
const yamma_hl_api_1 = require("yamma-hl-api");
const bytesToMB = (bytes) => bytes / 1024 / 1024;
const getUsedHeapMB = () => {
    return Math.ceil(bytesToMB((0, v8_1.getHeapStatistics)().used_heap_size));
};
exports.getUsedHeapMB = getUsedHeapMB;
const getHeapLimitMB = () => {
    return Math.floor(bytesToMB((0, v8_1.getHeapStatistics)().heap_size_limit));
};
exports.getHeapLimitMB = getHeapLimitMB;
let peakMem = (0, exports.getUsedHeapMB)();
let lastPoll = performance.now();
const pollMemory = (force) => {
    if (force || performance.now() + 50 >= lastPoll) {
        peakMem = Math.max(peakMem, (0, exports.getUsedHeapMB)());
        lastPoll = performance.now();
    }
};
exports.pollMemory = pollMemory;
const getPeakMB = () => peakMem;
exports.getPeakMB = getPeakMB;
const createMmParserAndMonitor = (...params) => {
    const mmParser = new yamma_hl_api_1.MmParser(...params);
    mmParser.on(yamma_hl_api_1.MmParserEvents.newLabel, exports.pollMemory);
    return mmParser;
};
exports.createMmParserAndMonitor = createMmParserAndMonitor;
