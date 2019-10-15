import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';

export function useDraft() {
  const {fetch} = Authentication.useContainer();
  const [drafts, setDrafts] = useState({});
  const [fetching, setFetching] = useState(false);

  const fetchDrafts = useCallback(
    async ({companyId}) => {
      const response = await fetch(`/drafts/${companyId}`);
      const result = await response.json();
      if (response.ok) {
        const objResult = R.mergeAll(result.map(d => ({[d.id]: d})));
        setDrafts(objResult);
      } else {
        throw new Error(result.error);
      }
    },
    [fetch],
  );

  async function createDraft(draft) {
    setFetching(true);
    const response = await fetch(`/drafts`, {
      method: 'POST',
      body: JSON.stringify(draft),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      const currentId = R.keys(R.pickBy(d => d.current, drafts))[0];
      const current = drafts[currentId];
      setDrafts({
        ...drafts,
        [current.id]: {...current, current: false},
        result,
      });
    } else {
      throw new Error(result.error);
    }
  }

  return {
    fetchDrafts,
    createDraft,
    drafts,
    fetching,
  };
}

const Draft = createContainer(useDraft);
export default Draft;
