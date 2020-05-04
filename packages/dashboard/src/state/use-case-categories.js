import {useState, useCallback, useEffect, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import DataDisplayOrder from './data-display-order';
import Company from './company';
import Draft from './draft';
import Authentication from './authentication';

function isDraft(useCaseCategory, publishedUseCaseCategories) {
  if (!useCaseCategory || !publishedUseCaseCategories) {
    return null;
  }

  const published = publishedUseCaseCategories.find(
    x => x.id === useCaseCategory.id,
  );
  if (!published) {
    return true;
  }

  return R.not(
    R.equals(
      R.omit(['isDraft'], useCaseCategory),
      R.omit(['isDraft'], published),
    ),
  );
}

export function useUseCaseCategory() {
  const {fetch, authenticated} = Authentication.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {drafts, fetchDrafts} = Draft.useContainer();
  const {company} = Company.useContainer();
  const [categories, setCategories] = useState({});
  const [allCategories, setAllCategories] = useState(null);
  const [fetching, setFetching] = useState(false);
  const {fetchDataDisplayOrder} = DataDisplayOrder.useContainer();

  const latest =
    drafts && drafts[Object.keys(drafts).find(key => drafts[key].current)];
  const publishedUseCaseCategories = useMemo(
    () => latest && latest.draftJson.categories,
    [latest],
  );

  useEffect(() => {
    if (!authenticated && Object.keys(categories).length) {
      setCategories({});
      setAllCategories(null);
    }
  }, [authenticated, categories]);

  useEffect(() => {
    fetchDrafts();
  }, [fetchDrafts]);

  const fetchCategories = useCallback(async () => {
    const response = await fetch(`/use_case_categories`);
    if (response.ok) {
      const rawResult = await response.json();
      const result = rawResult.map(ucc => ({
        ...ucc,
        isDraft: isDraft(ucc, publishedUseCaseCategories),
      }));

      const objResult = R.mergeAll(result.map(ucg => ({[ucg.id]: ucg})));

      setAllCategories(result);
      setCategories(objResult);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch, publishedUseCaseCategories]);

  async function createCategory({title, description}) {
    setFetching(true);
    const response = await fetch(`/use_case_categories`, {
      method: 'POST',
      body: JSON.stringify({title, description}),
    });
    const result = await response.json();
    try {
      if (response.ok) {
        await fetchDataDisplayOrder();
        setCategories(
          R.merge(
            {
              [result.id]: {
                ...result,
                isDraft: true,
              },
            },
            categories,
          ),
        );
      } else {
        throw new Error(result.error);
      }
      return result;
    } finally {
      setFetching(false);
    }
  }

  async function editCategory({id, title, description}) {
    setFetching(true);
    const response = await fetch(`/use_case_categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify({title, description}),
    });
    const result = await response.json();
    try {
      if (response.ok) {
        const ucc = {...result, isDraft: true};
        setCategories(
          R.mergeLeft({
            [result.id]: ucc,
          }),
        );
      } else {
        throw new Error(result.error);
      }
    } finally {
      setFetching(false);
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
          useCasesDisplayOrder,
        }),
      },
    );
    const result = await response.json();
    try {
      if (response.ok) {
        const ucc = {...result, isDraft: true};
        setCategories(
          R.mergeLeft({
            [result.id]: ucc,
          }),
        );
      } else {
        throw new Error(result.error);
      }
    } finally {
      setFetching(false);
    }
  }

  async function deleteCategory({id}) {
    setFetching(true);
    const response = await fetch(`/use_case_categories/${id}`, {
      method: 'DELETE',
    });
    const result = await response.json();

    try {
      if (response.ok) {
        await editDataDisplayOrder({
          companyId: company.id,
          dataKey: 'useCaseCategories',
          list: dataDisplayOrder.useCaseCategories.filter(ucg => ucg !== id),
        });
        setCategories(R.omit([id]));
      } else {
        throw new Error(result.error);
      }
    } finally {
      setFetching(false);
    }
  }

  return {
    allCategories,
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
