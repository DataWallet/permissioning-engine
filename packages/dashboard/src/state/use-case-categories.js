import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';

export function useUseCaseCategory() {
  const {fetch} = Authentication.useContainer();
  const [categories, setCategories] = useState(null);
  const [fetching, setFetching] = useState(false);

  const fetchCategories = useCallback(async () => {
    const response = await fetch(`/use_case_categories`);
    if (response.ok) {
      setCategories(await response.json());
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  async function createCategory({title, description}) {
    setFetching(true);
    const response = await fetch(`/use_case_categories`, {
      method: 'POST',
      body: JSON.stringify({title, description}),
    });
    const category = await response.json();
    setFetching(false);
    setCategories([...categories, category]);
  }

  async function editCategory({id, title, description}) {
    setFetching(true);
    const response = await fetch(`/use_case_categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify({title, description}),
    });
    const result = await response.json();
    setFetching(false);
    const index = R.findIndex(cat => cat.id === result.id, categories);
    const editAndSetCategory = R.pipe(
      R.update(index, result),
      setCategories,
    );
    editAndSetCategory(categories);
  }

  async function deleteCategory({id}) {
    setFetching(true);
    await fetch(`/use_case_categories/${id}`, {
      method: 'DELETE',
    });
    // const result = await response.json();
    setFetching(false);
    setCategories(categories.filter(cat => cat.id !== id));
  }

  return {
    categories,
    fetching,
    fetchCategories,
    createCategory,
    editCategory,
    deleteCategory,
  };
}

const UseCaseCategory = createContainer(useUseCaseCategory);
export default UseCaseCategory;
