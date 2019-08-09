import {useState} from 'react';
import * as R from 'ramda';
import {createContainer} from 'unstated-next';

import {getActivity} from '../services/activity';
import useFetch from '../utils/use-fetch';
import {useUser} from './user';

function parseDate(date) {
  return new Date(date).toLocaleString()
}

function parseStatus(status) {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

function addLink(activity) {
  let href;
  if ('useCaseId' in activity) {
    href = `/data/${activity.useCaseCategoryId}/${activity.useCaseId}`
  }
  else {
    href = `/requests/${activity.dataPointGroupRequestId}`;
  }
  return {
    ...activity,
    href
  }
}

const parseActivity = R.compose(
  R.evolve({
    date: parseDate,
    status: parseStatus
  }),
  addLink
)

export function useActivity() {
  const {userId} = useUser();
  const [activity, setActivity] = useState(null);

  return {
    activity,
    ...useFetch(
      () => getActivity(userId),
      R.compose(
        setActivity,
        R.map(parseActivity),
        R.reverse(),
      ),
    ),
  };
}

const Activity = createContainer(useActivity);

export default Activity;
