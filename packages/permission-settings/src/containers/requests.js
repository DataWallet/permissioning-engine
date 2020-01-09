import React, {useEffect} from 'react';
import * as R from 'ramda';
import {useParams} from 'react-router';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import Content from '@datawallet/ui/components/permissioning-app/content';
import RequestsComponent from '@datawallet/ui/screens/user-requests';
import useInterval from '@datawallet/ui/hooks/use-interval';
import zip from '@datawallet/zip';

import DataPointGroups from '../state/data-point-groups';
import Requests from '../state/requests';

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

async function handleDownloadClick(request) {
  const byPiTags = R.pipe(R.groupBy(R.prop('ccpaPiTag')))(
    request.dataPointGroups,
  );

  const response = await fetch(request.link);
  const blob = await response.blob();

  zip.useWebWorkers = false;
  const fs = new zip.fs.FS();

  await importBlob(fs, blob);
  fs.root.addText('ccpaCategories.json', JSON.stringify(byPiTags, null, 2));

  const resultBlob = await exportBlob(fs);
  downloadBlob(resultBlob, 'data-download.zip');
}

function RequestsDisplay({highlightedRequestId, categoryId}) {
  const {
    error: errorRequests,
    fetch: fetchRequests,
    fetching: fetchingRequests,
    requests,
  } = Requests.useContainer();

  const {
    error: errorDataPointGroups,
    fetch: fetchDataPointGroups,
    fetching: fetchingDataPointGroups,
    dataPointGroups,
  } = DataPointGroups.useContainer();

  useEffect(() => {
    fetchRequests();
    fetchDataPointGroups();
  }, [categoryId, fetchRequests, fetchDataPointGroups]);

  // TODO: remove me after the demo
  useInterval(fetchRequests, 5000);

  const fetching = fetchingRequests || fetchingDataPointGroups;

  if (fetching && !(requests && dataPointGroups)) {
    return <div>Loading</div>;
  }

  const error = errorRequests || errorDataPointGroups;

  if (error) {
    return (
      <Content>
        <Link to="/data">Go back</Link>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Uh oh.</Heading>
          {process.env.NODE_ENV && (
            <pre>
              {error.message}
              {error.stack}
            </pre>
          )}
        </Box>
      </Content>
    );
  }

  return (
    <RequestsComponent
      highlightedRequestId={highlightedRequestId}
      requests={R.pipe(
        R.sortBy(request => -request.requestedTs),
        R.map(request => ({
          ...request,
          onDownloadClick: () => {
            handleDownloadClick({
              ...request,
              dataPointGroups: request.dataPointGroups.map(({id}) =>
                R.find(R.propEq('id', id), dataPointGroups),
              ),
            });
          },
        })),
      )(requests || [])}
    />
  );
}

export default function RequestsContainer() {
  const {requestId} = useParams();
  return <RequestsDisplay highlightedRequestId={requestId} />;
}
