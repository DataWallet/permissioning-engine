import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';

export function useDraft() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [drafts, setDrafts] = useState({});
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && Object.keys(drafts).length) {
      setDrafts({});
    }
  }, [authenticated, drafts]);

  const fetchDrafts = useCallback(async () => {
    setFetching(true);
    try {
      const response = await fetch(`/drafts`);
      const result = await response.json();
      if (response.ok) {
        const objResult = R.mergeAll(result.map(d => ({[d.id]: d})));
        if (!R.equals(objResult, drafts)) {
          setDrafts(objResult);
        }
      } else {
        throw new Error(result.error);
      }
    } finally {
      setFetching(false);
    }
  }, [drafts, fetch]);

  const createDraft = useCallback(
    async draft => {
      setFetching(true);
      try {
        const response = await fetch(`/drafts`, {
          method: 'POST',
          body: JSON.stringify(draft),
        });
        const result = await response.json();
        if (response.ok) {
          setDrafts(R.mergeLeft({[result.id]: result}));
        } else {
          throw new Error(result.error);
        }
      } finally {
        setFetching(false);
      }
    },
    [fetch],
  );

  async function restore({password, versionId}) {
    setFetching(true);
    try {
      const response = await fetch(`/drafts/restore`, {
        method: 'POST',
        body: JSON.stringify({versionId, password}),
      });
      const result = await response.json();
      if (response.ok) {
        await fetchDrafts();
      } else {
        throw new Error(result.error);
      }
    } finally {
      setFetching(false);
    }
  }

  return {
    fetchDrafts,
    createDraft,
    drafts,
    fetching,
    restore,
  };
}

const Draft = createContainer(useDraft);
export default Draft;
