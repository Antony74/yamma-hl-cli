"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUnifierWithProgress = void 0;
const color = __importStar(require("picocolors"));
const yamma_hl_api_1 = require("yamma-hl-api");
const heapStatistics_1 = require("./heapStatistics");
const createUnifierWithProgress = (mmFilename, mmData, singleThread) => {
    const setProgress = (progress, done) => {
        process.stdout.write('\r' +
            color.gray(`deep parsing ${mmFilename}... ${Math.round(progress * 100)}%`));
        if (done) {
            console.log();
        }
        (0, heapStatistics_1.pollMemory)();
    };
    const progressCallback = (message) => {
        if (message.kind === 'progress') {
            setProgress(message.index / message.count, message.index === message.count);
        }
    };
    console.log(color.gray(`parsing ${mmFilename}`));
    const unifier = (0, yamma_hl_api_1.createUnifier)(mmData, {
        mm: {
            progressCallback,
            singleThread,
            createMmParser: heapStatistics_1.createMmParserAndMonitor,
        },
    });
    const proofCount = Array.from(unifier.mmParser.labelToNonSyntaxAssertionMap).filter(([_label, labeledStatement]) => {
        return labeledStatement instanceof yamma_hl_api_1.ProvableStatement;
    }).length;
    console.log(color.gray(`${proofCount} ${proofCount === 1 ? 'proof' : 'proofs'}`));
    return unifier;
};
exports.createUnifierWithProgress = createUnifierWithProgress;
