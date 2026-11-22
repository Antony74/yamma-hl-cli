#!/usr/bin/env node
"use strict";
// e.g. npm start examples/example.mm examples/ununified.mmp
// e.g. yammau examples/example.mm examples/ununified.mmp
Object.defineProperty(exports, "__esModule", { value: true });
const cli_1 = require("./cli");
const worker_threads_1 = require("worker_threads");
if (require.main === module && worker_threads_1.isMainThread) {
    (0, cli_1.cli)();
}
