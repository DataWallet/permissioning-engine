import React, {useState, useEffect} from 'react';
import ConfirmIdentity from '@datawallet/ui/screens/request/confirm-identity';

const DEMO_CODE = 'QWERTY123';

function useAlert(message) {
  useEffect(() => {
    setTimeout(() => alert(message), 1000);
  }, []);
}

const ConfirmIdentityContainer = ({history}) => {
  const [valid, setValid] = useState(true);

  useAlert(
    `This is an imaginary email to tell you your personal code:\n\n ${DEMO_CODE}`,
  );

  function confirmIdentity(code) {
    if (code === DEMO_CODE) {
      history.push('/wait');
    } else {
      setValid(false);
    }
  }

  return <ConfirmIdentity valid={valid} onConfirm={confirmIdentity} />;
};

export default ConfirmIdentityContainer;
