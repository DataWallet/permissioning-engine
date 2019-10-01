import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';

import {getRequests} from '../services/requests';
import useFetch from '../utils/use-fetch';
import User from './user';

export function useRequests() {
  const {userId, setEmails, fetch} = User.useContainer();
  const [requests, setRequests] = useState(null);

  const onFetch = useCallback(
    async freshRequests => {
      setRequests(freshRequests);
      // eslint-disable-next-line
      for (const request of freshRequests) {
        if (!request.lookupData || !Array.isArray(request.lookupData.emails)) {
          continue; // eslint-disable-line no-continue
        }

        const emails = request.lookupData.emails.map(x => x.id);
        const [primaryEmail] = emails;
        const primaryEmailBuffer = new TextEncoder().encode(primaryEmail);
        // eslint-disable-next-line no-await-in-loop
        const hashBuffer = await crypto.subtle.digest(
          'SHA-512',
          Buffer.from(primaryEmailBuffer),
        );
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hexDigest = hashArray
          .map(b => b.toString(16).padStart(2, '0'))
          .join('');

        if (hexDigest === userId) {
          setEmails(emails);
          break;
        }
      }
    },
    [setEmails, userId],
  );

  const fetcher = useCallback(() => getRequests(userId, fetch), [
    userId,
    fetch,
  ]);

  return {
    requests,
    ...useFetch(fetcher, onFetch),
  };
}

const Requests = createContainer(useRequests);

export default Requests;
