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
const child_process_1 = require("child_process");
const promises_1 = __importDefault(require("fs/promises"));
const path_1 = __importDefault(require("path"));
const execCmd_1 = require("./execCmd");
const profileCmd = `node --inspect --prof dist/index.js unify /set.mm/set.mm`;
const clean = () => __awaiter(void 0, void 0, void 0, function* () {
    const dirlist = yield promises_1.default.readdir(__dirname);
    for (const item of dirlist) {
        if (item.startsWith('isolate-') || item.startsWith('profile-')) {
            const filename = path_1.default.join(__dirname, item);
            console.log(`removing ${filename}`);
            yield promises_1.default.rm(filename);
        }
    }
});
const profile = () => {
    console.log(profileCmd);
    return new Promise((resolve) => {
        const yamma = (0, child_process_1.spawn)(profileCmd, {
            stdio: 'inherit',
            shell: true,
        });
        yamma.on('close', resolve);
    });
};
const main = () => __awaiter(void 0, void 0, void 0, function* () {
    yield clean();
    yield profile();
    const dirlist = yield promises_1.default.readdir(__dirname);
    for (const item of dirlist) {
        if (item.startsWith('isolate-')) {
            const logFilename = path_1.default.join(__dirname, item);
            const profileFilename = path_1.default.join(__dirname, item.replace('isolate-', 'profile-').replace('.log', '.txt'));
            yield (0, execCmd_1.execCmd)(`node --prof-process ${logFilename} > ${profileFilename}`);
        }
    }
});
main();
