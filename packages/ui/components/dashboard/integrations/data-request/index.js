import React from 'react';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Integration from '../integration';

const TABS = [
  [ACTIONS.DOWNLOAD, 'Download requests'],
  [ACTIONS.DELETE, 'Deletion requests'],
  // NOTE: commented out for now
  // [ACTIONS.LOOKUP, 'Lookup requests'],
];
export default function DataRequest(props) {
  return <Integration {...props} tabs={TABS} integrationType="requests" />;
}
