import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import uniqueId from 'lodash/uniqueId';

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);

  /**
   *
   * @param {{
   * icon?: import('react').ReactNode
   * message: import('react').ReactNode
   * type: 'SUCCESS'| 'ALERT' | 'DETAIL'
   * }} param0
   */
  const notify = useCallback(({icon, message, type}) => {
    setNotifications(
      R.concat([{id: uniqueId('notification-'), message, icon, type}]),
    );
  }, []);

  /**
   * @param {number} index
   */
  const clear = useCallback(({index}) => {
    setNotifications(R.remove(index, 1));
  }, []);

  return {
    notifications,
    notify,
    clear,
  };
}

const Notifications = createContainer(useNotifications);
export default Notifications;
