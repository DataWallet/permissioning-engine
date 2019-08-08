import {useState} from 'react';
import {createContainer} from 'unstated-next';

import {getActivity} from '../services/activity';
import useFetch from '../utils/use-fetch';
import {useUser} from './user';

export function useRequests() {
  const {userId} = useUser();
  const [activity, setActivity] = useState(null);

  return {
    activity,
    ...useFetch(
      () => getActivity(userId),
      data =>
        setActivity(
          data
            .map(r => ({
              ...r,
              date: new Date(r.date).toLocaleString(),
              status:
                r.status &&
                r.status.charAt(0).toUpperCase() + r.status.slice(1),
            }))
            .reverse(),
        ),
    ),
  };
}

const Requests = createContainer(useRequests);

export default Requests;
