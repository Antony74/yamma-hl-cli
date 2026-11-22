import { Unifier, UnifierResult } from 'yamma-hl-api';
export declare const processUnifierResult: (result: UnifierResult, mmpFilename: string) => Promise<void>;
export declare const unify: (unifier: Unifier, mmpFilenames: string[]) => Promise<void>;
