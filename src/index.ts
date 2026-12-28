#!/usr/bin/env node

// e.g. npm start examples/example.mm examples/ununified.mmp
// e.g. yamma examples/example.mm examples/ununified.mmp

import { cli } from './cli';
import { isMainThread } from 'worker_threads';

if (require.main === module && isMainThread) {
    cli();
}
