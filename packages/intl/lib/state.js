import {useState} from 'react';
import {createContainer} from 'unstated-next';

function useIntl() {
  const [messages, setMessages] = useState({});

  return {
    setMessages,
    messages,
  };
}

const Intl = createContainer(useIntl);
export default Intl;
