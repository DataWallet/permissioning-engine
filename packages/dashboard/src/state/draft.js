import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';
import Company from './company';

export function useDraft() {
  const {fetch} = Authentication.useContainer();
  const {company} = Company.useContainer();
  const [drafts, setDrafts] = useState({});
  const [fetching, setFetching] = useState(false);

  const fetchDrafts = useCallback(
    async ({companyId}) => {
      setFetching(true);
      try {
        const response = await fetch(`/drafts/${companyId}`);
        const result = await response.json();
        if (response.ok) {
          const objResult = R.mergeAll(result.map(d => ({[d.id]: d})));
          setDrafts(objResult);
        } else {
          throw new Error(result.error);
        }
      } finally {
        setFetching(false);
      }
    },
    [fetch],
  );

  async function createDraft(draft) {
    setFetching(true);
    try {
      const response = await fetch(`/drafts`, {
        method: 'POST',
        body: JSON.stringify(draft),
      });
      const result = await response.json();
      if (response.ok) {
        await fetchDrafts({companyId: company.id});
      } else {
        throw new Error(result.error);
      }
    } finally {
      setFetching(false);
    }
  }

  async function restore({password, versionId}) {
    setFetching(true);
    try {
      const response = await fetch(`/drafts/restore`, {
        method: 'POST',
        body: JSON.stringify({versionId, password}),
      });
      const result = await response.json();
      if (response.ok) {
        await fetchDrafts({companyId: company.id});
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
