import React, {useEffect, useState} from 'react';
import R from 'ramda';
import {useParams} from 'react-router';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import {decrypt} from 'eciesjs';
import Content from '@datawallet/ui/components/permissioning-app/content';
import RequestsComponent from '@datawallet/ui/screens/user-requests';
import useInterval from '@datawallet/ui/hooks/use-interval';
import {downloadBlob} from '@datawallet/common/browser/file-utils';
import {extension} from 'mime-types';
import Requests from '../state/requests';
import DataPointGroups from '../state/data-point-groups';

const privateKey =
  'c4a90d426bb8ec584a3d72fb71602378b4b8faed9fd430cb9c5165bc264fffda';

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
    // dataPointGroups,
  } = DataPointGroups.useContainer();
  const [downloadingFileList, setDownloadingFileList] = useState([]);
  useEffect(() => {
    fetchRequests();
    fetchDataPointGroups();
  }, [categoryId, fetchRequests, fetchDataPointGroups]);
  // TODO: remove me after the demo
  useInterval(fetchRequests, 5000);

  async function onDownloadClick(id) {
    setDownloadingFileList(R.pipe(R.concat([id]), R.uniq));

    const request = requests.find(x => x.id === id);
    const {link} = request;
    const encryptedRequest = await window.fetch(link);
    const encrypted = await encryptedRequest.arrayBuffer();
    const decrypted = decrypt(privateKey, Buffer.from(encrypted));
    const type = encryptedRequest.headers.get('Content-Type');
    const blob = new Blob([decrypted], {
      type,
    });
    await downloadBlob(
      blob,
      `${request.action}-${request.id}.${extension(type)}`,
    );

    setDownloadingFileList(R.pipe(R.reject(R.equals(id)), R.uniq));
  }

  const fetching = fetchingRequests || fetchingDataPointGroups;

  if (fetching && !requests) {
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
        R.map(request => ({
          ...request,
          downloading: downloadingFileList.includes(request.id),
        })),
        R.sortBy(request => -request.requestedTs),
      )(requests || [])}
      onDownloadClick={onDownloadClick}
    />
  );
}

export default function RequestsContainer() {
  const {requestId} = useParams();
  return <RequestsDisplay highlightedRequestId={requestId} />;
}
