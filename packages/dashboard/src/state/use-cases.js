import {useState, useCallback, useEffect, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import UseCaseCategories from './use-case-categories';
import Authentication from './authentication';
import Draft from './draft';

function isDraft(useCase, publishedUseCases) {
  if (!useCase || !publishedUseCases) {
    return null;
  }

  const published = publishedUseCases.find(x => x.id === useCase.id);
  if (!published) {
    return true;
  }

  const a = {
    ...useCase,
    dataPointGroups: useCase.dataPointGroups.map(x => x.id).sort(),
  };
  const b = {
    ...published,
    dataPointGroups: published.dataPointGroups.map(x => x.id).sort(),
  };
  const is = R.not(R.equals(R.omit(['isDraft'], a), R.omit(['isDraft'], b)));
  return is;
}

export function useUseCase() {
  const {
    categories,
    editUseCasesDisplayOrder,
  } = UseCaseCategories.useContainer();
  const {drafts, fetchDrafts} = Draft.useContainer();
  const {fetch, authenticated} = Authentication.useContainer();
  const [useCases, setUseCases] = useState({});
  const [allUseCases, setAllUseCases] = useState([]);
  const [useCase, setUseCase] = useState(null);
  const [fetching, setFetching] = useState(false);

  const latest =
    drafts && drafts[Object.keys(drafts).find(key => drafts[key].current)];
  const publishedUseCases = useMemo(() => latest && latest.draftJson.useCases, [
    latest,
  ]);

  useEffect(() => {
    if (!authenticated && Object.keys(useCases).length) {
      setUseCases({});
      setAllUseCases(null);
    }
  }, [authenticated, useCases]);

  useEffect(() => {
    fetchDrafts();
  }, [fetchDrafts]);

  const fetchUseCase = useCallback(
    async ({id, useCaseCategoryId}) => {
      setFetching(true);
      const response = await fetch(
        `/use_case_categories/${useCaseCategoryId}/use_cases/${id}`,
      );
      const result = await response.json();
      if (response.ok) {
        setUseCase({...result, isDraft: isDraft(result, publishedUseCases)});
        setFetching(false);
        return result;
      }
      setFetching(false);
      throw new Error(result.error);
    },
    [fetch, publishedUseCases],
  );

  const fetchAllUseCases = useCallback(async () => {
    const response = await fetch(`/use_cases`);
    const rawResult = await response.json();
    setFetching(false);
    if (response.ok) {
      const result = rawResult.map(uc => ({
        ...uc,
        isDraft: isDraft(uc, publishedUseCases),
      }));
      const objResult = R.mergeAll(result.map(uc => ({[uc.id]: uc})));

      setAllUseCases(objResult);
    } else {
      throw new Error(rawResult.error);
    }
  }, [fetch, publishedUseCases]);

  const fetchUseCases = useCallback(
    async ({useCaseCategoryId}) => {
      const response = await fetch(
        `/use_case_categories/${useCaseCategoryId}/use_cases`,
      );
      const rawResult = await response.json();
      setFetching(false);
      if (response.ok) {
        const result = rawResult.map(uc => ({
          ...uc,
          isDraft: isDraft(uc, publishedUseCases),
        }));
        const objResult = R.mergeAll(result.map(uc => ({[uc.id]: uc})));

        setUseCases(objResult);
      } else {
        throw new Error(rawResult.error);
      }
    },
    [fetch, publishedUseCases],
  );

  async function createUseCase(form) {
    setFetching(true);
    const response = await fetch(
      `/use_case_categories/${form.useCaseCategoryId}/use_cases`,
      {
        method: 'POST',
        body: JSON.stringify(form),
      },
    );
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      const uc = {...result, isDraft: true};
      setUseCases(
        R.mergeLeft({
          [result.id]: uc,
        }),
      );
      setAllUseCases(
        R.mergeLeft({
          [result.id]: uc,
        }),
      );
      await editUseCasesDisplayOrder({
        id: form.useCaseCategoryId,
        useCasesDisplayOrder: [
          ...categories[form.useCaseCategoryId].useCasesDisplayOrder,
          result.id,
        ],
      });
    } else {
      throw new Error(result.error);
    }
  }

  async function editUseCase(form) {
    setFetching(true);
    const {id} = form;
    const response = await fetch(
      `/use_case_categories/${form.useCaseCategoryId}/use_cases/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify(form),
      },
    );
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      const uc = {...result, isDraft: true};
      setUseCases(
        R.mergeLeft({
          [result.id]: uc,
        }),
      );
      setAllUseCases(
        R.mergeLeft({
          [result.id]: uc,
        }),
      );
    } else {
      throw new Error(result.error);
    }
  }

  async function deleteUseCase({id, useCaseCategoryId}) {
    setFetching(true);
    const response = await fetch(
      `/use_case_categories/${useCaseCategoryId}/use_cases/${id}`,
      {
        method: 'DELETE',
      },
    );
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setUseCases(R.omit([id]));
      setAllUseCases(R.omit([id]));
      await editUseCasesDisplayOrder({
        id: useCaseCategoryId,
        useCasesDisplayOrder: categories[
          useCaseCategoryId
        ].useCasesDisplayOrder.filter(ucId => ucId !== id),
      });
    } else {
      throw new Error(result.error);
    }
  }

  return {
    allUseCases,
    useCases,
    useCase,
    fetching,
    fetchUseCases,
    fetchAllUseCases,
    createUseCase,
    fetchUseCase,
    editUseCase,
    deleteUseCase,
  };
}

const UseCase = createContainer(useUseCase);
export default UseCase;
