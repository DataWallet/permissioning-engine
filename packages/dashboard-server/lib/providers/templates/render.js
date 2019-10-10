import fs from 'fs';
import {join} from 'path';

export default async function renderTemplate(templateName, variables) {
  const template = await new Promise((resolve, reject) => {
    fs.readFile(join(__dirname, `${templateName}.md`), (err, data) => {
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
