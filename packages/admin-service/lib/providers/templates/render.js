import fs from 'fs';
import {join} from 'path';

const templates = fs
  .readdirSync(join(__dirname))
  .filter(x => x !== 'render.js')
  .reduce((acc, fileName) => {
    const withoutExt = fileName.substring(0, fileName.lastIndexOf('.'));
    acc[withoutExt] = join(__dirname, fileName);
    return acc;
  }, {});

export default async function renderTemplate(templateName, variables) {
  const template = await new Promise((resolve, reject) => {
    fs.readFile(templates[templateName], (err, data) => {
      if (err) {
        reject(err);
        return;
      }

      resolve(data.toString('utf8'));
    });
  });

  return template.replace(/\{\{(.+?)\}\}/g, (substring, varName) => {
    if (!(varName in variables)) {
      throw new Error(`Missing template variable ${substring}`);
    }

    return variables[varName];
  });
}
