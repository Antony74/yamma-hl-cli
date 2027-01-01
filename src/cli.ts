import fsp from 'fs/promises';

import prettyms from 'pretty-ms';

import {
    ProvableStatement,
    truncateBefore,
    truncateAfter,
    truncateCount,
    decompress,
    UnifierConfigComplete,
    defaultConfig,
    compress,
} from 'yamma-hl-api';

import { createUnifierWithProgress } from './createUnifierWithProgress';
import { parseArgs } from './parseArgs';
import { info } from './diagnosticsString';
import { unify } from './unify';
import { get } from './get';

import {
    createMmParserAndMonitor,
    getHeapLimitMB,
    getPeakMB,
    pollMemory,
} from './heapStatistics';

export const cli = async () => {
    const startTime = performance.now();

    const args = parseArgs(process.argv);
    const { mmFile, command } = args;

    const config: UnifierConfigComplete = {
        ...defaultConfig,
        mm: {
            ...defaultConfig.mm,
            createMmParser: createMmParserAndMonitor,
        },
    };

    try {
        info(`reading ${mmFile}`);
        const mmData = await fsp.readFile(mmFile, {
            encoding: 'utf-8',
        });

        let compressCount = 0;

        if (command === 'compress' || command === 'decompress') {
            config.mm.progressCallback = (message) => {
                if (message.kind === 'compression') {
                    info(`${command}ing ${message.label}`);
                    ++compressCount;
                }
            };
        }

        switch (command) {
            case 'unify': {
                const unifier = createUnifierWithProgress(
                    mmFile,
                    mmData,
                    args.singleThread,
                );
                await unify(unifier, args.mmpFiles);
                break;
            }
            case 'get': {
                const unifier = createUnifierWithProgress(mmFile, mmData, true);

                if (args.all) {
                    args.proofIds = Array.from(
                        unifier.mmParser.labelToStatementMap.entries(),
                    )
                        .filter(
                            ([_label, statement]) =>
                                statement instanceof ProvableStatement,
                        )
                        .map(([label]) => label);
                }

                await get(unifier, args.proofIds);
                break;
            }
            case 'truncate': {
                info(`parsing ${mmFile}`);
                switch (args.subCommand) {
                    case 'before': {
                        const result = truncateBefore(
                            mmData,
                            args.proofIdOrCount,
                            config,
                        );
                        info(`writing ${mmFile}`);
                        await fsp.writeFile(mmFile, result);
                        break;
                    }
                    case 'after': {
                        const result = truncateAfter(
                            mmData,
                            args.proofIdOrCount,
                            config,
                        );
                        info(`writing ${mmFile}`);
                        await fsp.writeFile(mmFile, result);
                        break;
                    }
                    case 'count': {
                        const result = truncateCount(
                            mmData,
                            parseInt(args.proofIdOrCount),
                            config,
                        );
                        info(`writing ${mmFile}`);
                        await fsp.writeFile(mmFile, result);
                        break;
                    }
                }
                break;
            }
            case 'compress': {
                info(`parsing ${mmFile}`);

                const result = compress(
                    mmData,
                    args.proofIds,
                    args.all,
                    config,
                );

                info(`writing ${mmFile}`);
                await fsp.writeFile(mmFile, result);
                info(`${compressCount} proof(s) compressed`);
                break;
            }
            case 'decompress': {
                info(`parsing ${mmFile}`);

                const result = decompress(
                    mmData,
                    args.proofIds,
                    args.all,
                    config,
                );

                info(`writing ${mmFile}`);
                await fsp.writeFile(mmFile, result);
                info(`${compressCount} proof(s) decompressed`);
                break;
            }
            default: {
                throw new Error(`${command} is not implemented`);
            }
        }

        pollMemory(true);
        const memInfo = `peak mem ${getPeakMB()}MB of ${getHeapLimitMB()}MB`;

        const endTime = performance.now();
        info(`done (${prettyms(endTime - startTime)}, ${memInfo})`);
    } catch (e) {
        if (e instanceof Error) {
            console.error(e.message);
            process.exit(1);
        } else {
            throw e;
        }
    }
};
