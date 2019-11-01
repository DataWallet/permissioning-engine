import {useState, useCallback} from 'react';
import {decode} from 'jsonwebtoken';
import {createContainer} from 'unstated-next';
import fetch from '../services/fetch';

const KEY = 'D.A.S.H.B.O.A.R.D/session';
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

export function useAuthentication() {
  const localSession = readSession();
  const [session, setSession] = useState(localSession);
  const [authenticated, setAuthenticated] = useState(Boolean(localSession));
  const [authenticating, setAuthenticating] = useState(false);
  const [authenticationError, setAuthenticationError] = useState(null);

  const logout = useCallback(error => {
    setSession(null);
    setAuthenticated(false);
    setAuthenticationError(error);
    setAuthenticating(false);
    clearSession();
  }, []);

  async function login({email, password}) {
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
  }

  function register() {
    throw new Error('todo: register');
  }

  function authenticatedFetch(url, options = {}) {
    if (!session || !session.token) {
      throw new Error('No session found');
    }

    const {headers, ...rest} = options;
    return fetch(url, {
      headers: {
        ...(headers || {}),
        Authorization: `Bearer ${session.token}`,
        'Content-Type': 'application/json',
      },
      ...rest,
    });
  }

  return {
    session,
    authenticated,
    authenticating,
    authenticationError,
    login,
    logout,
    register,
    fetch: authenticatedFetch,
  };
}

const Authentication = createContainer(useAuthentication);
export default Authentication;
