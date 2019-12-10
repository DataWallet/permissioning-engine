import zip from './legacy-zip.js/zip';
import addFs from './legacy-zip.js/zip-fs';
import addExtra from './legacy-zip.js/zip-ext';

addFs(zip);
addExtra(zip);

export default zip;
