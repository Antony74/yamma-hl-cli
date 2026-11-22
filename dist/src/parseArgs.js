"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseArgs = exports.examples = void 0;
const yargs_1 = __importDefault(require("yargs"));
const helpers_1 = require("yargs/helpers");
const commands = [
    'unify',
    'get',
    // 'compress',
    // 'decompress',
    'truncate',
];
exports.examples = {
    unify: [
        'yamma unify demo0.mm th1.mmp',
        'yamma unify set.mm impt.mmp dju1p1e2.mmp',
    ],
    get: ['yamma get demo0.mm th1', 'yamma get set.mm impt dju1p1e2'],
    compress: [
        'yamma compress demo0.mm th1',
        'yamma compress set.mm impt dju1p1e2',
    ],
    decompress: [
        'yamma decompress demo0.mm th1',
        'yamma decompress set.mm impt dju1p1e2',
    ],
    truncate: [
        'yamma truncate set.mm --before dju1p1e2',
        'yamma truncate set.mm --after impt',
        'yamma truncate set.mm --count 100',
    ],
};
const parseArgs = (argv) => {
    const parsed = (0, yargs_1.default)((0, helpers_1.hideBin)(argv))
        .scriptName('yamma')
        .command(['unify <mmFile> [mmpFiles...]', 'u'], 'Unify any given .mmp filenames', (yargs) => {
        return yargs
            .positional('mmFile', {
            description: 'A .mm file',
            type: 'string',
        })
            .positional('mmpFilenames', {
            description: 'Zero or more .mmp files',
            type: 'string',
        })
            .option('single-thread', { alias: 's' })
            .example(exports.examples.unify[0], '')
            .example(exports.examples.unify[1], '');
    })
        .command(['get <mmFile> [proofIds...]', 'g'], 'Get proofs and create .mmp files', (yargs) => {
        return yargs
            .positional('mmFile', {
            description: 'A .mm file',
            type: 'string',
        })
            .positional('proofIds', {
            description: 'Zero or more proof identifiers from the .mm file',
            type: 'string',
        })
            .option('all', {
            description: 'Create .mmp files for all(!) proofs',
        })
            .example(exports.examples.get[0], '')
            .example(exports.examples.get[1], '');
    })
        // .command(
        //     ['compress <mmFile> [proofIds...]', 'c'],
        //     'Compress proofs in .mm',
        //     (yargs) => {
        //         return yargs
        //             .positional('mmFile', {
        //                 description: 'A .mm file',
        //                 type: 'string',
        //             })
        //             .positional('proofIds', {
        //                 describe:
        //                     'Zero or more proof identifiers from the .mm file',
        //                 type: 'string',
        //             })
        //             .option('all', {
        //                 description: 'Compress all(!) proofs',
        //             })
        //             .example(examples.compress[0], '')
        //             .example(examples.compress[1], '');
        //     },
        // )
        // .command(
        //     ['decompress <mmFile> [proofIds...]', 'd'],
        //     'Decompress proofs in .mm',
        //     (yargs) => {
        //         return yargs
        //             .positional('mmFile', {
        //                 description: 'A .mm file',
        //                 type: 'string',
        //             })
        //             .positional('proofIds', {
        //                 description:
        //                     'Zero or more proof identifiers from the .mm file',
        //                 type: 'string',
        //             })
        //             .option('all', {
        //                 description: 'Decompress all(!) proofs',
        //             })
        //             .example(examples.decompress[0], '')
        //             .example(examples.decompress[1], '');
        //     },
        // )
        .command(['truncate <mmFile> <proofIdOrCount>', 't'], 'Truncate .mm file', (yargs) => {
        return yargs
            .positional('mmFile', {
            description: 'A .mm filename',
            type: 'string',
        })
            .option('before', {
            alias: 'b',
            type: 'boolean',
            description: 'File should be truncated before the given proof',
        })
            .option('after', {
            alias: 'a',
            type: 'boolean',
            description: 'File should be truncated after the given proof',
        })
            .option('count', {
            alias: 'c',
            type: 'boolean',
            description: 'File should be truncated at the given count of proofs',
        })
            .positional('proofIdOrCount', {
            description: 'Proof to truncate .mm before or after, or total count of proofs desired after truncation',
            type: 'string',
        })
            .example(exports.examples.truncate[0], '')
            .example(exports.examples.truncate[1], '')
            .example(exports.examples.truncate[2], '');
    })
        .middleware((argv) => {
        const fullCommand = commands.find((command) => argv._[0] === command.charAt(0));
        argv.command = fullCommand !== null && fullCommand !== void 0 ? fullCommand : argv._[0];
    })
        .strictCommands()
        .demandCommand(1)
        .parseSync();
    switch (parsed.command) {
        case 'get':
            return {
                command: 'get',
                mmFile: parsed.mmFile,
                proofIds: parsed.proofIds,
                all: parsed.all ? true : false,
            };
        // case 'compress':
        //     return {
        //         command: 'compress',
        //         mmFile: parsed.mmFile as string,
        //         proofIds: parsed.proofIds as string[],
        //         all: parsed.all ? true : false,
        //     };
        // case 'decompress':
        //     return {
        //         command: 'decompress',
        //         mmFile: parsed.mmFile as string,
        //         proofIds: parsed.proofIds as string[],
        //         all: parsed.all ? true : false,
        //     };
        case 'truncate':
            const optionCount = [
                parsed.before,
                parsed.after,
                parsed.count,
            ].filter((flag) => flag === true).length;
            if (optionCount !== 1) {
                console.error(`truncate command expected exactly one --before, --after, --count option.  Found ${optionCount}`);
                process.exit(1);
            }
            if (parsed.before) {
                return {
                    command: 'truncate',
                    mmFile: parsed.mmFile,
                    subCommand: 'before',
                    proofIdOrCount: parsed.proofIdOrCount,
                };
            }
            else if (parsed.after) {
                return {
                    command: 'truncate',
                    mmFile: parsed.mmFile,
                    subCommand: 'after',
                    proofIdOrCount: parsed.proofIdOrCount,
                };
            }
            else {
                const countString = parsed.proofIdOrCount;
                const count = Number.parseInt(countString);
                if (isNaN(count)) {
                    console.error(`truncate count expected a number.  Found ${countString}`);
                    process.exit(1);
                }
                return {
                    command: 'truncate',
                    mmFile: parsed.mmFile,
                    subCommand: 'count',
                    proofIdOrCount: countString,
                };
            }
        case 'unify':
        default:
            return {
                command: 'unify',
                mmFile: parsed.mmFile,
                mmpFiles: parsed.mmpFiles,
                singleThread: parsed.singleThread ? true : false,
            };
    }
};
exports.parseArgs = parseArgs;
