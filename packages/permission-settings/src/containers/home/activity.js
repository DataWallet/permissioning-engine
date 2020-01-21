import React, {useEffect, useState} from 'react';
import * as R from 'ramda';
import {Box, Heading} from 'grommet';
import HomeScreen from '@datawallet/ui/screens/activity/';
import Content from '@datawallet/ui/components/permissioning-app/content';
import zip from '@datawallet/zip';
import {extension} from 'mime-types';
import {decrypt} from 'eciesjs';

import User from '../../state/user';
import Company from '../../state/company';
import Activity from '../../state/activity';
import DataPointGroups from '../../state/data-point-groups';

function importBlob(fs, blob) {
  return new Promise((resolve, reject) => {
    fs.importBlob(blob, resolve, reject);
  });
}

function exportBlob(fs) {
  return new Promise((resolve, reject) => {
    fs.exportBlob(resolve, R.identity, reject);
  });
}

// TODO use the function from common once #229 is merged
/**
 * @param {Blob} blob
 */
export async function downloadBlob(blob, fileName) {
  const temp = document.createElement('a');
  temp.setAttribute('style', 'display: none !important;');
  document.body.appendChild(temp);
  const url = window.URL.createObjectURL(blob);
  temp.setAttribute('href', url);
  temp.setAttribute('download', fileName);
  temp.click();

  window.URL.revokeObjectURL(url);
  document.body.removeChild(temp);
}

async function handleDownloadClick(
  {downloadUrl, dataPointGroups},
  fetchPrivateKey,
) {
  const byPiTags = R.pipe(R.groupBy(R.prop('ccpaPiTag')))(dataPointGroups);

  const [privateKey, encryptedRequest] = await Promise.all([
    fetchPrivateKey().then(x => x.json()),
    fetch(downloadUrl),
  ]);

  if (!encryptedRequest.ok) {
    throw new Error(
      `Error while getting encrypted file from S3: ${await encryptedRequest.text()}`,
    );
  }

  const encrypted = await encryptedRequest.arrayBuffer();
  const decrypted = decrypt(privateKey, Buffer.from(encrypted));
  const type = encryptedRequest.headers.get('Content-Type');
  const blob = new Blob([decrypted], {
    type,
  });

  zip.useWebWorkers = false;
  const fs = new zip.fs.FS();
  if (blob.type === 'application/zip') {
    await importBlob(fs, blob);
  } else {
    await fs.root.addBlob(`data.${extension(blob.type)}`, blob);
  }
  fs.root.addText('ccpaCategories.json', JSON.stringify(byPiTags, null, 2));

  const resultBlob = await exportBlob(fs);
  downloadBlob(resultBlob, 'data-download.zip');
}

function findDataPointGroupName(dataPointGroups) {
  return id => {
    const group = (dataPointGroups || []).find(x => x.id === id);
    if (!group) {
      return null;
    }
    return group.name;
  };
}

function makeDescription({activity, name, dataPointGroups, companyName}) {
  if (name === 'sender') {
    return 'Your Blockchain ID';
  }
  if (name === 'useCaseId') {
    return activity.useCase;
  }
  if (name === 'dataPointGroupIds') {
    return activity.dataPointGroups
      .map(findDataPointGroupName(dataPointGroups))
      .join(', ');
  }
  if (name === 'dataPointGroupRequestId') {
    return 'ID of your request';
  }
  if (name === 'action') {
    return 'Your selected action';
  }
  if (name === 'user') {
    return 'Your user ID';
  }
  if (name === 'companyId') {
    return `Company ID of ${companyName}`;
  }
  return null;
}

export default function() {
  const {publicData} = Company.useContainer();
  const {emails, fetchPrivateKey} = User.useContainer();
  const {fetch, fetching, activity} = Activity.useContainer();
  const {
    fetch: fetchDataPointGroups,
    dataPointGroups,
  } = DataPointGroups.useContainer();
  const [downloadMap, setDownloading] = useState({});

  async function onDownloadClick(a) {
    setDownloading(map => ({
      ...map,
      [a.id]: true,
    }));

    try {
      await handleDownloadClick(a, fetchPrivateKey);
      setDownloading(map => ({
        ...map,
        [a.id]: false,
      }));
    } catch (e) {
      setDownloading(map => ({
        ...map,
        [a.id]: `Your file is currently unavailable. For security and privacy reasons, we only keep your data, encrypted, for 7 days. Re-request your data to access a new archive of your personal information.`,
      }));
    }
  }

  useEffect(() => {
    fetch();
    fetchDataPointGroups();
  }, [fetch, fetchDataPointGroups]);

  if (fetching && !activity) {
    return (
      <Content>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Loading...</Heading>
        </Box>
      </Content>
    );
  }

  return (
    <HomeScreen
      email={emails[0]}
      companyName={publicData.name}
      activities={(activity || []).map(a => ({
        ...a,
        onDownloadClick: a.downloadUrl ? () => onDownloadClick(a) : null,
        downloading: downloadMap[a.id] === true,
        downloadError: downloadMap[a.id],
        txDetailsParams: {
          blockChainId: a.txDetails.sender,
          blockChainMessage: a.txDetails.msg,
          blockChainMessageParams: Object.entries(a.txDetails.params || {}).map(
            ([name, value]) => ({
              description: makeDescription({
                name,
                activity: a,
                dataPointGroups,
                companyName: (publicData || {}).name,
              }),
              name,
              value,
            }),
          ),
          blockNumber: a.txDetails.blockNumber,
          date: a.date,
          transactionHash: a.hash,
          useCaseId: a.useCaseId,
          useCaseName: a.useCase,
        },
      }))}
    />
  );
}
