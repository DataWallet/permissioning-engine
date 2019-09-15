import {useState} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';

export function useUseCase() {
  const {fetch} = Authentication.useContainer();
  const [useCases, setUseCases] = useState(null);
  const [useCase, setUseCase] = useState(null);
  const [fetching, setFetching] = useState(false);

  function resetUseCases() {
    setUseCases(null);
  }

  async function fetchUseCase({id}) {
    setFetching(true);
    const response = await fetch(`/use_case/${id}`);
    const result = await response.json();
    if (response.ok) {
      setFetching(false);
      setUseCase(result);
      return result;
    }
    setFetching(false);
    throw new Error(result.error);
  }

  async function fetchUseCases({useCaseCategoryId}) {
    const response = await fetch(
      `/use_case?useCaseCategoryId=${useCaseCategoryId}`,
    );
    if (response.ok) {
      setUseCases(await response.json());
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }

  async function createUseCase(form) {
    setFetching(true);
    const response = await fetch(`/use_case`, {
      method: 'POST',
      body: JSON.stringify(form),
    });
    const jsonResponse = await response.json();
    setFetching(false);
    setUseCases([...useCases, jsonResponse]);
  }

  async function editUseCase(form) {
    setFetching(true);
    const {id} = form;
    const response = await fetch(`/use_case/${id}`, {
      method: 'PUT',
      body: JSON.stringify(form),
    });
    const result = await response.json();
    setFetching(false);
    const index = R.findIndex(uc => uc.id === result.id, useCases);
    const editAndSetUseCases = R.pipe(
      R.update(index, result),
      setUseCases,
    );
    editAndSetUseCases(useCases);
  }

  async function deleteUseCase({id}) {
    setFetching(true);
    await fetch(`/use_case/${id}`, {
      method: 'DELETE',
    });
    // const result = await response.json();
    setUseCases(useCases.filter(uc => uc.id !== id));
    setFetching(false);
  }

  function resetUseCase() {
    setUseCase(null);
  }

  return {
    useCases,
    useCase,
    fetching,
    fetchUseCases,
    createUseCase,
    fetchUseCase,
    editUseCase,
    deleteUseCase,
    resetUseCases,
    resetUseCase,
  };
}

const UseCase = createContainer(useUseCase);
export default UseCase;
