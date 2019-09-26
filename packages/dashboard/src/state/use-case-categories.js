import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import DataDisplayOrder from './data-display-order';
import Company from './company';
import Authentication from './authentication';

export function useUseCaseCategory() {
  const {fetch} = Authentication.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
    createDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {company} = Company.useContainer();
  const [categories, setCategories] = useState({});
  const [fetching, setFetching] = useState(false);

  const fetchCategories = useCallback(async () => {
    const response = await fetch(`/use_case_categories`);
    if (response.ok) {
      const result = await response.json();

      const objResult = R.mergeAll(result.map(ucg => ({[ucg.id]: ucg})));

      setCategories(objResult);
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
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setCategories(R.merge({[result.id]: result}, categories));
      await editDataDisplayOrder({
        companyId: company.id,
        useCaseCategories: result.id,
      });
    } else {
      throw new Error(result.error);
    }
  }

  async function editCategory({id, title, description}) {
    setFetching(true);
    const response = await fetch(`/use_case_categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify({title, description}),
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setCategories({...categories, [id]: result});
    } else {
      throw new Error(result.error);
    }
  }
  async function editUseCasesDisplayOrder({id, useCasesDisplayOrder}) {
    setFetching(true);
    const response = await fetch(
      `/use_case_categories/use_case_display_order/${id}`,
      {
        method: 'PUT',
        body: JSON.stringify({
          id,
          useCasesDisplayOrder: JSON.stringify(useCasesDisplayOrder),
        }),
      },
    );
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      setCategories({...categories, [id]: result});
    } else {
      throw new Error(result.error);
    }
  }

  async function deleteCategory({id}) {
    setFetching(true);
    const response = await fetch(`/use_case_categories/${id}`, {
      method: 'DELETE',
    });
    const result = await response.json();
    setFetching(false);
    if (response.ok) {
      await createDataDisplayOrder({
        companyId: company.id,
        dataKey: 'useCaseCategories',
        list: dataDisplayOrder.useCaseCategories.filter(ucg => ucg !== id),
      });
      setCategories(R.omit([id], categories));
    } else {
      throw new Error(result.error);
    }
  }

  return {
    categories,
    fetching,
    fetchCategories,
    createCategory,
    editCategory,
    editUseCasesDisplayOrder,
    deleteCategory,
  };
}

const UseCaseCategory = createContainer(useUseCaseCategory);
export default UseCaseCategory;
