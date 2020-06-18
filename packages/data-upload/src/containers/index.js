import React, {useEffect} from 'react';
import {Redirect} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';

import UploadFile from '@datawallet/ui/components/data-upload/upload-file';
import FileUploaded from '@datawallet/ui/components/data-upload/file-uploaded';
import {Box} from 'grommet';
import Request from '../state/request';

export default function Index({
  match: {
    params: {requestId},
  },
}) {
  const {
    error,
    fetchRequest,
    request,
    uploadFile,
    removeFile,
    uploading,
    fetching,
  } = Request.useContainer();

  useEffect(() => {
    fetchRequest(requestId);
  }, [requestId, fetchRequest]);

  if ((!error && !request) || fetching) {
    return null; // todo loading
  }

  if (error) {
    return <Redirect to="/" />;
  }

  return (
    <Content>
      <Box margin="auto" pad={{top: '160px'}} width="large">
        {request.sha512 ? (
          <FileUploaded
            onRemove={() => removeFile(requestId)}
            error={error}
            requestId={requestId}
            request={request}
          />
        ) : (
          <UploadFile
            isUploading={uploading}
            onUpload={file => uploadFile(requestId, file)}
            error={error}
            requestId={requestId}
          />
        )}
      </Box>
    </Content>
  );
}
