import {useState} from 'react';
import {createContainer} from 'unstated-next';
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
    const response = await fetch(`/use_case/${id}`);
    if (response.ok) {
      setUseCase(await response.json());
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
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

  async function editUseCase() {
    return undefined;
  }

  return {
    useCases,
    useCase,
    fetching,
    fetchUseCases,
    createUseCase,
    fetchUseCase,
    editUseCase,
    resetUseCases,
  };
}

const UseCase = createContainer(useUseCase);
export default UseCase;
