import {useState} from 'react';
import {decode} from 'jsonwebtoken';
import {DASHBOARD_BACK_END_URL} from '@datawallet/constants/urls';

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

function writeSession(session) {
  localStorage.setItem(KEY, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(KEY);
}

export default function useAuthentication() {
  const localSession = readSession();
  const [session, setSession] = useState(localSession);
  const [authenticated, setAuthenticated] = useState(Boolean(localSession));
  const [authenticating, setAuthenticating] = useState(false);
  const [authenticationError, setAuthenticationError] = useState(null);

  function login({email, password}) {
    setAuthenticating(true);
    return fetch(`${DASHBOARD_BACK_END_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({email, password}),
    })
      .then(response => {
        setAuthenticating(false);

        if (response.ok) {
          return response.json().then(newSession => {
            writeSession(newSession);
            setAuthenticated(true);
            setSession(decode(newSession));
          });
        }

        return response.json().then(({error}) => {
          setAuthenticationError(error);
        });
      })
      .catch(error => {
        setAuthenticating(false);
        setAuthenticationError(error.message);
      });
  }

  function logout() {
    setSession(null);
    setAuthenticated(false);
    setAuthenticationError(null);
    setAuthenticating(false);
    clearSession();
  }

  function register() {
    throw new Error('todo: register');
  }

  return {
    session,
    authenticated,
    authenticating,
    authenticationError,
    login,
    logout,
    register,
  };
}
