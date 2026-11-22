export type CommonArgs = {
    mmFile: string;
};
export type UnifyArgs = CommonArgs & {
    command: 'unify';
    mmpFiles: string[];
    singleThread: boolean;
};
export type GetArgs = CommonArgs & {
    command: 'get';
    proofIds: string[];
    all: boolean;
};
export type TruncateBeforeArgs = CommonArgs & {
    command: 'truncate';
    subCommand: 'before';
    proofIdOrCount: string;
};
export type TruncateAfterArgs = CommonArgs & {
    command: 'truncate';
    subCommand: 'after';
    proofIdOrCount: string;
};
export type TruncateCountArgs = CommonArgs & {
    command: 'truncate';
    subCommand: 'count';
    proofIdOrCount: string;
};
export type Args = UnifyArgs | GetArgs | TruncateBeforeArgs | TruncateAfterArgs | TruncateCountArgs;
export declare const examples: {
    readonly unify: readonly ['yamma unify demo0.mm th1.mmp', 'yamma unify set.mm impt.mmp dju1p1e2.mmp'];
    readonly get: readonly ['yamma get demo0.mm th1', 'yamma get set.mm impt dju1p1e2'];
    readonly compress: readonly ['yamma compress demo0.mm th1', 'yamma compress set.mm impt dju1p1e2'];
    readonly decompress: readonly ['yamma decompress demo0.mm th1', 'yamma decompress set.mm impt dju1p1e2'];
    readonly truncate: readonly ['yamma truncate set.mm --before dju1p1e2', 'yamma truncate set.mm --after impt', 'yamma truncate set.mm --count 100'];
};
export declare const parseArgs: (argv: string[]) => Args;
