"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cli = void 0;
const promises_1 = __importDefault(require("fs/promises"));
const pretty_ms_1 = __importDefault(require("pretty-ms"));
const yamma_hl_api_1 = require("yamma-hl-api");
const createUnifierWithProgress_1 = require("./createUnifierWithProgress");
const parseArgs_1 = require("./parseArgs");
const diagnosticsString_1 = require("./diagnosticsString");
const unify_1 = require("./unify");
const get_1 = require("./get");
const heapStatistics_1 = require("./heapStatistics");
const cli = () => __awaiter(void 0, void 0, void 0, function* () {
    const startTime = performance.now();
    const args = (0, parseArgs_1.parseArgs)(process.argv);
    const { mmFile, command } = args;
    const config = {
        mm: {
            createMmParser: heapStatistics_1.createMmParserAndMonitor,
        },
    };
    try {
        (0, diagnosticsString_1.info)(`reading ${mmFile}`);
        const mmData = yield promises_1.default.readFile(mmFile, {
            encoding: 'utf-8',
        });
        switch (command) {
            case 'unify': {
                const unifier = (0, createUnifierWithProgress_1.createUnifierWithProgress)(mmFile, mmData, args.singleThread);
                yield (0, unify_1.unify)(unifier, args.mmpFiles);
                break;
            }
            case 'get': {
                const unifier = (0, createUnifierWithProgress_1.createUnifierWithProgress)(mmFile, mmData, true);
                if (args.all) {
                    args.proofIds = Array.from(unifier.mmParser.labelToStatementMap.entries())
                        .filter(([_label, statement]) => statement instanceof yamma_hl_api_1.ProvableStatement)
                        .map(([label]) => label);
                }
                yield (0, get_1.get)(unifier, args.proofIds);
                break;
            }
            case 'truncate':
                (0, diagnosticsString_1.info)(`parsing ${mmFile}`);
                switch (args.subCommand) {
                    case 'before':
                        {
                            const result = (0, yamma_hl_api_1.truncateBefore)(mmData, args.proofIdOrCount, config);
                            (0, diagnosticsString_1.info)(`writing ${mmFile}`);
                            yield promises_1.default.writeFile(mmFile, result);
                        }
                        break;
                    case 'after':
                        {
                            const result = (0, yamma_hl_api_1.truncateAfter)(mmData, args.proofIdOrCount, config);
                            (0, diagnosticsString_1.info)(`writing ${mmFile}`);
                            yield promises_1.default.writeFile(mmFile, result);
                        }
                        break;
                    case 'count':
                        {
                            const result = (0, yamma_hl_api_1.truncateCount)(mmData, parseInt(args.proofIdOrCount), config);
                            (0, diagnosticsString_1.info)(`writing ${mmFile}`);
                            yield promises_1.default.writeFile(mmFile, result);
                        }
                        break;
                }
                break;
            // case 'compress':
            // case 'decompress': {
            //     info(`parsing ${mmFile}`);
            //     const result = compressOrDecompressProofs(
            //         command,
            //         mmData,
            //         args.proofIds,
            //         args.all,
            //         config,
            //         (label) => info(`${command}ing ${label}`),
            //     );
            //     info(`writing ${mmFile}`);
            //     await fsp.writeFile(mmFile, result);
            //     break;
            // }
            default:
                throw new Error(`${command} is not implemented`);
        }
        (0, heapStatistics_1.pollMemory)(true);
        const memInfo = `peak mem ${(0, heapStatistics_1.getPeakMB)()}MB of ${(0, heapStatistics_1.getHeapLimitMB)()}MB`;
        const endTime = performance.now();
        (0, diagnosticsString_1.info)(`done (${(0, pretty_ms_1.default)(endTime - startTime)}, ${memInfo})`);
    }
    catch (e) {
        if (e instanceof Error) {
            console.error(e.message);
            process.exit(1);
        }
        else {
            throw e;
        }
    }
});
exports.cli = cli;
