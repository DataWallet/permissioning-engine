import React from 'react';
import Integration from '../integration';

const TABS = [['sync', 'Synchronize permissions']];

export default function Permissions(props) {
  return <Integration {...props} tabs={TABS} integrationType="permissions" />;
}
