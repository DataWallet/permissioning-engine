import {useState} from 'react';
import {createContainer} from 'unstated-next';

import {getRequests} from '../services/requests';
import useFetch from '../utils/use-fetch';
import {useUser} from './user';

export function useRequests() {
  const {userId} = useUser();
  const [requests, setRequests] = useState(null);

  return {
    requests,
    ...useFetch(() => getRequests(userId), setRequests),
  };
}

const Requests = createContainer(useRequests);

export default Requests;
