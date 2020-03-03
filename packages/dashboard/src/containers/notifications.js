import React from 'react';
import Notification from '@datawallet/ui/components/notifications';
import NotificationState from '../state/notifications';

export default function NotificationContainer() {
  const {notifications, clear} = NotificationState.useContainer();
  return <Notification notifications={notifications} onDismiss={clear} />;
}
