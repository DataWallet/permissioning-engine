import React from 'react';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Integration from '../integration';

const TABS = [[ACTIONS.DO_NOT_SELL, 'Do not sell requests']];
export default function DataRequest(props) {
  return (
    <Integration {...props} tabs={TABS} integrationType={ACTIONS.DO_NOT_SELL} />
  );
}
