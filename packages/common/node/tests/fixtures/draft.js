import * as path from 'path';
import {readFileSync} from 'fs';

const draft = JSON.parse(readFileSync(path.join(__dirname, 'draft.json')));

export default draft;
