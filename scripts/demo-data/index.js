import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {v4} from 'uuid';
import {createAndSendDraft} from '../../packages/admin-service/lib/utils/drafts';
import {getAllByCompanyId} from '../../packages/admin-service/lib/models/user';
import {restore} from '../../packages/admin-service/lib/models/draft';

const {readFile} = promises;

const file = 'draft.json';

async function run(msg, cb) {
  process.stdout.write('\n' + msg);
  const now = Date.now();
  if (typeof cb === 'function') await cb();
  else await cb;
  process.stdout.write(`${chalk.green('OK')} ${Date.now() - now}ms`);
}

const companyId = '00000000-0000-0000-0000-000000000000';
const description = 'Test draft';

// hacky way to generate new IDs everytime we want
// to deploy a new draft
function getNewDraft(draft) {
  const strDraft = JSON.stringify(draft);
  const regex = /(\{){0,1}[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}(\}){0,1}/g;
  const uuids = strDraft.match(regex);

  let newStrDraft = JSON.stringify(draft);
  uuids.forEach(uuid => {
    if (uuid === '00000000-0000-0000-0000-000000000000') {
      // leave default branding
      return;
    }

    newStrDraft = newStrDraft.replace(new RegExp(uuid, 'g'), v4());
  });

  return transformFlatDraftIntoNested(JSON.parse(newStrDraft));
}

function transformFlatDraftIntoNested(flatDraft) {
  flatDraft.dataPointGroups = flatDraft.dataPointGroups.map(
    ({dataSources, ...dpg}) => ({
      ...dpg,
      dataSources: dataSources.map(dsId =>
        flatDraft.dataSources.find(({id}) => id === dsId),
      ),
    }),
  );

  flatDraft.useCases = flatDraft.useCases.map(({dataPointGroups, ...uc}) => ({
    ...uc,
    dataPointGroups: dataPointGroups.map(dpgId =>
      flatDraft.dataPointGroups.find(({id}) => id === dpgId),
    ),
  }));

  return flatDraft;
}

/**
 * 1. add use cases
 * 2. add data point groups
 * 3. add data sources
 * 4. assign data point groups to use cases
 * 5. assign data sources to data point groups
 * 6. add categories
 */
async function main() {
  console.log(`\n${chalk.whiteBright('Creating demo data...')}`);

  const draft = await readFile(join(__dirname, file))
    .then(b => b.toString())
    .then(s => JSON.parse(s));

  const newDraft = getNewDraft(draft);

  const users = await getAllByCompanyId(companyId);
  const userId = users[0].id;

  const dLog = `publishing draft`;

  await run(dLog, async () => {
    const draftWithDescription = {
      draftJson: newDraft,
      description: description,
    };

    const storedDraft = await createAndSendDraft(draftWithDescription, {
      id: userId,
      companyId: companyId,
    });

    const versionId = storedDraft.id;
    await restore({versionId, companyId});
  });
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
