import React, {useEffect} from 'react';
import Content from '@datawallet/ui/components/dashboard/content';

import UploadFile from '@datawallet/ui/components/data-upload/upload-file';
import CodeSnippet from '@datawallet/ui/components/code-snippet';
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
    uploading,
    fetching,
  } = Request.useContainer();

  useEffect(() => {
    fetchRequest(requestId);
  }, [requestId, fetchRequest]);

  if (fetching) {
    return null; // todo loading
  }

  return (
    <Content>
      {request ? (
        <div>
          TODO: file exists{' '}
          <CodeSnippet code={JSON.stringify(request, null, 4)} />
        </div>
      ) : (
        <UploadFile
          isUploading={uploading}
          onUpload={file => uploadFile(requestId, file)}
          error={error}
          requestId={requestId}
        />
      )}
    </Content>
  );
}
