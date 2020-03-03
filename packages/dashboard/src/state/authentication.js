import {useState, useCallback} from 'react';
import {decode} from 'jsonwebtoken';
import {createContainer} from 'unstated-next';
import fetch from '../services/fetch';

const KEY = 'D.A.S.H.B.O.A.R.D/session';
const FIRST_LOGIN_KEY = 'D.A.S.H.B.O.A.R.D/firstLogin';
function readSession() {
  try {
    const token = JSON.parse(localStorage.getItem(KEY));
    if (token) {
      return {
        token,
        ...decode(token),
      };
    }
    return null;
  } catch (e) {
    return null;
  }
}

function writeToken(session) {
  localStorage.setItem(KEY, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(KEY);
}

function readFirstLogin() {
  try {
    const value = JSON.parse(localStorage.getItem(FIRST_LOGIN_KEY));
    if (value !== null) {
      return value;
    }
    return true;
  } catch (e) {
    return true;
  }
}

function setLocalFirstLogin(value) {
  localStorage.setItem(FIRST_LOGIN_KEY, JSON.stringify(value));
}

export function useAuthentication() {
  const localSession = readSession();
  const localFirstLogin = readFirstLogin();
  if (localFirstLogin) {
    setLocalFirstLogin(false);
  }

  const [session, setSession] = useState(localSession);
  const [authenticated, setAuthenticated] = useState(Boolean(localSession));
  const [authenticating, setAuthenticating] = useState(false);
  const [authenticationError, setAuthenticationError] = useState(null);
  const [firstLogin, setFirstLogin] = useState(localFirstLogin);

  const logout = useCallback(error => {
    setSession(null);
    setAuthenticated(false);
    setAuthenticationError(error);
    setAuthenticating(false);
    clearSession();
  }, []);

  const login = useCallback(async ({email, password}) => {
    setAuthenticating(true);
    try {
      const response = await fetch(`auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email, password}),
      });

      if (response.ok) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const token = await response.json();
        writeToken(token);
        setSession({token, ...decode(token)});
        setAuthenticated(true);
      } else {
        const {error} = await response.json();
        setAuthenticationError(error);
      }
    } catch (error) {
      setAuthenticationError(error.message);
    } finally {
      setAuthenticating(false);
    }
  }, []);

  const register = useCallback(async ({companyName, email, password}) => {
    const response = await fetch('user/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({companyName, email, password}),
    });

    if (!response.ok) {
      return response.json();
    }

    return null;
  }, []);

  const requestEmailResetLink = useCallback(async email => {
    setAuthenticating(true);
    try {
      const response = await fetch(`auth/forgot`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email}),
      });

      if (!response.ok) {
        const {error} = await response.json();
        throw new Error(error);
      }
    } finally {
      setAuthenticating(false);
    }
  }, []);

  const getEmailWithResetPasswordToken = useCallback(async token => {
    const response = await fetch(`auth/email/${token}`);

    if (!response.ok) {
      const {error} = await response.json();
      throw new Error(error);
    }
    const email = await response.json();
    return email;
  }, []);

  const resetPasswordWithToken = useCallback(async ({password, token}) => {
    setAuthenticating(true);
    try {
      const response = await fetch(`auth/reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({password, token}),
      });

      if (!response.ok) {
        const {error} = await response.json();
        throw new Error(error);
      }
    } finally {
      setAuthenticating(false);
    }
  }, []);

  const getInfoWithToken = useCallback(async token => {
    const response = await fetch(`auth/info/${token}`);

    if (!response.ok) {
      const {error} = await response.json();
      throw new Error(error);
    }
    const email = await response.json();
    return email;
  }, []);

  const onJoinWithToken = useCallback(async ({token, password, name}) => {
    setAuthenticating(true);
    try {
      const response = await fetch(`auth/join`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({password, token, name}),
      });

      if (!response.ok) {
        const {error} = await response.json();
        throw new Error(error);
      }
    } finally {
      setAuthenticating(false);
    }
  }, []);

  const authenticatedFetch = useCallback(
    (url, options = {}) => {
      if (!session || !session.token) {
        throw new Error('No session found');
      }

      const {headers, ...rest} = options;
      return fetch(url, {
        headers: {
          ...(headers || {}),
          Authorization: `Bearer ${session.token}`,
          'Content-Type': 'application/json',
          'Cache-Control': 'no-cache, no-store',
          Expires: '0',
          Pragma: 'no-cache',
        },
        ...rest,
      });
    },
    [session],
  );

  return {
    session,
    authenticated,
    authenticating,
    authenticationError,
    login,
    logout,
    register,
    fetch: authenticatedFetch,
    requestEmailResetLink,
    getEmailWithResetPasswordToken,
    resetPasswordWithToken,
    getInfoWithToken,
    onJoinWithToken,
    firstLogin,
    setFirstLogin,
  };
}

const Authentication = createContainer(useAuthentication);
export default Authentication;
