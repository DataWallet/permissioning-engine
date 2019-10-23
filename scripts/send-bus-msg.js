#!/usr/bin/env node -r esm

import {readFileSync} from 'fs';
import {v4 as uuid} from 'uuid';
import {argv} from 'yargs';
import {send} from '@datawallet/bus-stop';

async function main({topic}) {
  const fileContent = readFileSync(0, 'utf-8');
  const body = JSON.parse(fileContent);
  console.log(`Sending message to ${topic}`);
  await send({
    body,
    correlationId: `send-bus-msg.js-${uuid()}`,
    topic,
  });
}

main(argv)
  .then(() => {
    process.exit(0);
  })
  .catch(e => {
    console.error(e);
    process.exit(1);
  });
