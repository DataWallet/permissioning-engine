import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import UseCaseCategories from './use-case-categories';
import Authentication from './authentication';

export function useUseCase() {
  const {
    categories,
    editUseCasesDisplayOrder,
  } = UseCaseCategories.useContainer();
  const {fetch, authenticated} = Authentication.useContainer();
  const [useCases, setUseCases] = useState({});
  const [allUseCases, setAllUseCases] = useState([]);
  const [useCase, setUseCase] = useState(null);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && Object.keys(useCases).length) {
      setUseCases({});
      setAllUseCases(null);
    }
  }, [authenticated, useCases]);

  const fetchUseCase = useCallback(
    async ({id, useCaseCategoryId}) => {
      setFetching(true);
      const response = await fetch(
        `/use_case_categories/${useCaseCategoryId}/use_cases/${id}`,
      );
      const result = await response.json();
      if (response.ok) {
        setFetching(false);
        setUseCase(result);
        return result;
      }
      setFetching(false);
      throw new Error(result.error);
    },
    [fetch],
  );

  const fetchAllUseCases = useCallback(async () => {
    const response = await fetch(`/use_cases`);
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      const objResult = R.mergeAll(result.map(uc => ({[uc.id]: uc})));

      setAllUseCases(objResult);
    } else {
      throw new Error(result.error);
    }
  }, [fetch]);

  const fetchUseCases = useCallback(
    async ({useCaseCategoryId}) => {
      const response = await fetch(
        `/use_case_categories/${useCaseCategoryId}/use_cases`,
      );
      const result = await response.json();
      setFetching(false);
      if (response.ok) {
        const objResult = R.mergeAll(result.map(uc => ({[uc.id]: uc})));

        setUseCases(objResult);
      } else {
        throw new Error(result.error);
      }
    },
    [fetch],
  );

  async function createUseCase(form) {
    setFetching(true);
    const response = await fetch(
      `/use_case_categories/${form.useCaseCategoryId}/use_cases`,
      {
        method: 'POST',
        body: JSON.stringify(R.pickBy(Boolean, form)),
      },
    );
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setUseCases(R.merge({[result.id]: result}, useCases));
      setAllUseCases(R.merge({[result.id]: result}, allUseCases));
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
        body: JSON.stringify(R.pickBy(Boolean, form)),
      },
    );
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setUseCases({...useCases, [id]: result});
      setAllUseCases({...allUseCases, [id]: result});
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
      setUseCases(R.omit([id], useCases));
      setAllUseCases(R.omit([id], allUseCases));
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
