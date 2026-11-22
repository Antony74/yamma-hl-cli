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
exports.unify = exports.processUnifierResult = void 0;
const promises_1 = __importDefault(require("fs/promises"));
const yamma_hl_api_1 = require("yamma-hl-api");
const diagnosticsString_1 = require("./diagnosticsString");
const processUnifierResult = (result, mmpFilename) => __awaiter(void 0, void 0, void 0, function* () {
    const mmpParser = result.mmpUnifier.mmpParser;
    const diagnosticsString = (0, diagnosticsString_1.getDiagnosticsString)(mmpFilename, mmpParser);
    if (diagnosticsString) {
        console.log();
        console.log(diagnosticsString);
        console.log();
    }
    const errors = mmpParser.diagnostics.filter((item) => item.severity === 1);
    if (errors.length === 0) {
        (0, diagnosticsString_1.info)(`writing ${mmpFilename}`);
        yield promises_1.default.writeFile(mmpFilename, result.text);
    }
});
exports.processUnifierResult = processUnifierResult;
const unify = (unifier, mmpFilenames) => __awaiter(void 0, void 0, void 0, function* () {
    for (const mmpFilename of mmpFilenames) {
        (0, diagnosticsString_1.info)(`reading ${mmpFilename}`);
        const mmpUnunifiedData = yield promises_1.default.readFile(mmpFilename, {
            encoding: 'utf-8',
        });
        (0, diagnosticsString_1.info)(`unifying ${mmpFilename}`);
        const result = yield unifier.unify(mmpUnunifiedData);
        // Re-parse the mmp file because we need the diagnostics from after unification rather than before
        const mmpParser = (0, yamma_hl_api_1.parseMmp)(result.text, unifier.mmParser);
        result.mmpUnifier.mmpParser = mmpParser;
        yield (0, exports.processUnifierResult)(result, mmpFilename);
    }
});
exports.unify = unify;
