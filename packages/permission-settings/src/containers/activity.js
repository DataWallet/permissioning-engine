import React from 'react';
import Activity from '@datawallet/ui/screens/activity/';

const activities = [
  {
    id: 1,
    date: '23/08/2019 13:17',
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
  },
  {
    id: 2,
    date: '23/08/2019 13:17',
    useCase: 'Data Download',
    status: 'Requested',
  },
  {
    id: 3,
    date: '23/08/2019 13:17',
    useCase: 'Data Deletion',
    status: 'Complete',
  },
  {
    id: 4,
    date: '23/08/2019 13:17',
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
  },
];
export default function ActivityContainer() {
  return <Activity activities={activities} />;
}
