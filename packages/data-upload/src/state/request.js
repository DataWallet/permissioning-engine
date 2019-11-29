import {createContainer} from 'unstated-next';
import {useState, useCallback} from 'react';
import {encrypt} from 'eciesjs';
import {DATA_UPLOAD_SERVICE_URL} from '@datawallet/constants/urls';
import {getSHA512, fileToBuffer} from '@datawallet/common/browser/file-utils';

function useRequest() {
  const [request, setRequest] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const publicKey = request && request.publicKey;

  const fetchRequest = useCallback(async requestId => {
    setFetching(true);
    try {
      const response = await fetch(`${DATA_UPLOAD_SERVICE_URL}/${requestId}`);
      const json = await response.json();
      if (!response.ok) {
        throw new Error(json.error);
      }
      setRequest(json);
    } catch (err) {
      setError(err);
    } finally {
      setFetching(false);
    }
  }, []);

  const uploadFile = useCallback(
    async (requestId, file) => {
      setUploading(true);
      if (!(file instanceof File)) {
        return;
      }

      const encrypted = encrypt(publicKey, await fileToBuffer(file));

      const response = await fetch(`${DATA_UPLOAD_SERVICE_URL}/${requestId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ContentType: file.type,
          EncryptedContentLength: encrypted.byteLength,
          sha512: await getSHA512(file),
          lastModifiedAt: file.lastModified,
        }),
      });

      const {signedPost} = await response.json();
      const {fields, url} = signedPost;
      try {
        const data = new FormData();
        Object.keys(fields).forEach(field => {
          data.append(field, fields[field]);
        });
        data.append('file', new Blob([encrypted]));

        await fetch(url, {
          method: 'POST',
          body: data,
          mode: 'no-cors',
        });
      } catch (e) {
        setError(e);
      } finally {
        setUploading(false);
      }

      await fetchRequest(requestId);
    },
    [fetchRequest, publicKey],
  );

  const removeFile = useCallback(
    async requestId => {
      setUploading(true);
      try {
        await fetch(`${DATA_UPLOAD_SERVICE_URL}/${requestId}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'x-dw-sha512': request.sha512,
          },
        });
      } finally {
        setUploading(false);
      }
      await fetchRequest(requestId);
    },
    [fetchRequest, request],
  );

  return {
    request,
    uploading,
    fetching,
    fetchRequest,
    uploadFile,
    removeFile,
    error,
  };
}

const Request = createContainer(useRequest);
export default Request;
