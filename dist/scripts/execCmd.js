"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCmd = void 0;
const child_process_1 = require("child_process");
const execCmd = (command, options) => {
    console.log(command);
    return new Promise((resolve, reject) => {
        (0, child_process_1.exec)(command, Object.assign(Object.assign({ env: process.env }, options), { encoding: 'utf-8' }), (error, stdout, stderr) => {
            resolve(stdout);
        });
    });
};
exports.execCmd = execCmd;
