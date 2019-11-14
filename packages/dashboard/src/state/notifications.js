import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import uniqueId from 'lodash/uniqueId';

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);

  /**
   * @param {string} message
   * @param {('SUCCESS'| 'ALERT' | 'DETAIL')} type
   * @param {Node} icon
   */
  const notify = ({icon, message, type}) => {
    setNotifications([
      ...notifications,
      {id: uniqueId('notification-'), message, icon, type},
    ]);
  };

  /**
   * @param {number} index
   */
  const clear = useCallback(
    ({index}) => {
      setNotifications(R.remove(index, 1, notifications));
    },
    [notifications],
  );

  return {
    notifications,
    notify,
    clear,
  };
}

const Notifications = createContainer(useNotifications);
export default Notifications;
