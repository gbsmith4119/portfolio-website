import { copyFile, access } from 'fs/promises';
import { constants } from 'fs';
import path from 'path';

const distDir = path.resolve(process.cwd(), 'dist');
const src = path.join(distDir, 'index.html');
const dest = path.join(distDir, '404.html');

(async () => {
  try {
    await access(src, constants.F_OK);
    await copyFile(src, dest);
    console.log('Copied index.html → 404.html');
  } catch (err) {
    console.error('Failed to copy index.html to 404.html:', err);
    process.exit(1);
  }
})();
