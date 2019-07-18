import React, {useState} from 'react';
import {Set} from 'immutable';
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
    id: '123',
  },
  {
    heading: 'GM Onstar Services information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
    id: '456',
  },
  {
    heading: 'Vehicle Telemetry information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
    id: '789',
  },
  {
    heading: 'Advertising Partner information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
    id: '147',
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
  const [selectedPoints, setSelected] = useState(
    Set(dataPointGroup.filter(x => x.selected).map(x => x.id)),
  );
  return (
    <ManageData
      categories={categories}
      dataPointGroup={dataPointGroup.map(x => ({
        ...x,
        selected: selectedPoints.has(x.id),
      }))}
      onDataPointChange={ids => {
        if (selectedPoints.isSuperset(ids)) {
          setSelected(selectedPoints.subtract(ids));
        } else {
          setSelected(selectedPoints.union(ids));
        }
      }}
      requests={requests}
    />
  );
}
