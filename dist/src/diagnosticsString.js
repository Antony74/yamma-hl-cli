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
exports.getDiagnosticsString = exports.info = void 0;
const color = __importStar(require("picocolors"));
const info = (s) => {
    console.log(color.gray(s));
};
exports.info = info;
const severityFnArray = [
    color.redBright,
    color.redBright,
    color.yellowBright,
    color.blue,
    color.gray,
];
const severityStringArray = [
    'error',
    'error',
    'warning',
    'information',
    'hint',
].map((value, index) => severityFnArray[index](value));
const getDiagnosticsString = (filename, mmpParser) => {
    const lines = mmpParser.textToParse.split('\n');
    return mmpParser.diagnostics
        .map(({ range: { start: { line, character }, end, }, severity, code, message, }) => {
        const filenameString = color.cyanBright(filename);
        const lineString = color.yellowBright(line);
        const characterString = color.yellowBright(character);
        const severityString = severityStringArray[severity !== null && severity !== void 0 ? severity : 1];
        const severityFn = severityFnArray[severity !== null && severity !== void 0 ? severity : 1];
        const codeString = color.gray(`${code}:`);
        const lineNumberString = color.bgWhite(color.black(line));
        const lineText = lines[line].replaceAll('\r', '');
        const lineTextSpaces = color.bgWhite(' '.repeat(`${line}`.length));
        const underline = [
            ' '.repeat(character),
            severityFn('~'.repeat(Math.max(end.character - character, 1))),
        ].join('');
        return [
            `${filenameString}:${lineString}:${characterString} - ${severityString} ${codeString} ${message}`,
            ``,
            `${lineNumberString} ${lineText}`,
            `${lineTextSpaces} ${underline}`,
            ``,
        ].join('\n');
    })
        .join('\n');
};
exports.getDiagnosticsString = getDiagnosticsString;
