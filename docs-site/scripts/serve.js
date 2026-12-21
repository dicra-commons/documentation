const {spawn} = require('node:child_process');
const path = require('node:path');

require('dotenv').config({path: path.resolve(process.cwd(), '.env')});

const port = process.env.PORT || '3000';
const bin = process.platform === 'win32' ? 'docusaurus.cmd' : 'docusaurus';

const child = spawn(bin, ['serve', '--port', port], {stdio: 'inherit'});

child.on('exit', (code) => process.exit(code ?? 0));
