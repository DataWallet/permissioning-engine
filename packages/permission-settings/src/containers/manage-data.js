import React from 'react';
import Reload from '@datawallet/ui/svg/reload.svg';
import ManageData from '@datawallet/ui/screens/manage-data';

const categories = [
  {
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    id: 'marketing',
  },
  {
    name: 'Emergency Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    id: 'emergency',
  },
  {
    name: 'Location Services',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    id: 'location',
  },
  {
    name: 'Engineering and product improvement',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    id: 'improvements',
  },
  {
    name: 'Data sharing with our partners',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    id: 'partners',
  },
];

const dataPointGroup = [
  {
    heading: 'GM ID account and vehicle information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
  {
    heading: 'GM Onstar Services information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    heading: 'Vehicle Telemetry information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    heading: 'Advertising Partner information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
];

const requests = [
  {
    title: 'Your data download progress',
    heading: 'Preparing your data download',
    requestedAt: '12/08/2019 :09:30',
    status:
      'Your download can take up to 7 days to proccess. Please be potient.',
    statusIcon: <Reload />,
  },
  {
    title: 'Your data deletion progress',
    heading: 'Waiting for download',
    requestedAt: '12/08/2019 :09:30',
    status: 'Currently waiting on download before completing deletion.',
  },
];

export default function ManageDataContainer() {
  return (
    <ManageData
      categories={categories}
      dataPointGroup={dataPointGroup}
      requests={requests}
    />
  );
}
