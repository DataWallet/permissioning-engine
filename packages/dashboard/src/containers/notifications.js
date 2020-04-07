import React from 'react';
import Notification from '@datawallet/ui/components/notifications';
import NotificationState from '../state/notifications';
import Theme from '../state/theme';

export default function NotificationContainer() {
  const {notifications, clear} = NotificationState.useContainer();
  const {revampedTheme} = Theme.useContainer(); // TODO: remove when we have the theme for everything
  return (
    <Notification
      notifications={notifications}
      onDismiss={clear}
      theme={revampedTheme}
    />
  );
}
