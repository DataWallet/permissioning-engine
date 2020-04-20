import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import Content from '@datawallet/ui/components/dashboard/content';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import {CCPA_PI_TAGS, THIRD_PARTY_TYPES} from '@datawallet/constants/ccpa';
import DataPointGroupsState from '../../state/data-point-groups';
import DataSourcesState from '../../state/data-sources';
import BusinessCategoriesState from '../../state/business-categories';
import Notification from '../../state/notifications';

const DEFAULT_FORM = {
  id: null,
  title: '',
  description: '',
  externalId: '',
  ccpaPITag: '',
  businessCategories: [],
  selectedDataSources: [],
  optInByDefault: false,
  warningMessage: null,
  requiredMessage: null,
  shares: [],
  buyers: [],
};

function DataPointGroups({
  match: {
    params: {dataPointGroupsId},
  },
  history: {push: redirect},
}) {
  const {
    dataPointGroups,
    createDataPointGroups,
    editDataPointGroups,
  } = DataPointGroupsState.useContainer();
  const {
    businessCategories,
    fetchBusinessCategories,
  } = BusinessCategoriesState.useContainer();

  const {dataSources, fetchDataSources} = DataSourcesState.useContainer();
  const {notify} = Notification.useContainer();

  const [form, setForm] = useState(DEFAULT_FORM);

  const resetForm = () => {
    setForm(DEFAULT_FORM);
  };
  useEffect(() => {
    fetchDataSources();
    fetchBusinessCategories();
  }, [fetchDataSources, fetchBusinessCategories]);

  useEffect(() => {
    const dpg = dataPointGroups[dataPointGroupsId];
    const filterBusinessCategoryByType = type =>
      (dpg.businessCategories || [])
        .filter(({categoryType}) => categoryType === type)
        .map(({id: categoryId}) => {
          const bc = (businessCategories || []).find(
            ({id}) => id === categoryId,
          );
          if (!bc) {
            return null;
          }
          return {
            value: bc.id,
            label: bc.title,
          };
        })
        .filter(Boolean);
    const filledForm = dpg
      ? {
          ...dpg,
          selectedDataSources: (dpg.dataSources || []).map(ds => ({
            value: ds.id,
            label: ds.title,
          })),
          ccpaPITag: {
            value: dpg.ccpaPITag,
            label: dpg.ccpaPITag,
          },
          buyers: filterBusinessCategoryByType(THIRD_PARTY_TYPES.BUYERS),
          shares: filterBusinessCategoryByType(THIRD_PARTY_TYPES.SHARES),
        }
      : DEFAULT_FORM;
    setForm(filledForm);
  }, [dataPointGroups, dataPointGroupsId, businessCategories]);

  const resetSelect = ({name}) => {
    setForm(
      R.mergeLeft({
        [name]: [],
      }),
    );
  };
  const handleSelectChange = (values, {name}) => {
    setForm(
      R.mergeLeft({
        [name]: values || [],
      }),
    );
  };

  const onSubmitDataPointGroups = () => {
    const {id, selectedDataSources, ccpaPITag, shares, buyers} = form;

    const ds = selectedDataSources
      ? selectedDataSources.map(d => ({id: d.value}))
      : [];

    const buyersArr = buyers.map(({value}) => ({
      categoryType: THIRD_PARTY_TYPES.BUYERS,
      id: value,
    }));

    const sharesArr = shares.map(({value}) => ({
      categoryType: THIRD_PARTY_TYPES.SHARES,
      id: value,
    }));

    const tag = ccpaPITag ? ccpaPITag.value : null;

    const data = {
      ...form,
      dataSources: ds,
      ccpaPITag: tag,
      businessCategories: [...buyersArr, ...sharesArr],
    };
    if (id) {
      editDataPointGroups(data);
      notify({message: 'Data object edited successfully!', type: 'SUCCESS'});
    } else {
      createDataPointGroups(data);
      notify({message: 'Data object added successfully!', type: 'SUCCESS'});
    }
    resetForm();
    redirect('/data-mapping/data-objects');
  };

  const onRequiredChecked = () => {
    setForm(R.mergeLeft({requiredMessage: ''}));
  };
  const handleInputChange = evt => {
    setForm(R.mergeLeft({[evt.target.name]: evt.target.value}));
  };

  return (
    <Content backURL="/data-mapping/data-objects">
      <RoundedBox
        containerBoxStyle={{width: '100%'}}
        render={() => (
          <DataObjectForm
            {...form}
            onSubmit={onSubmitDataPointGroups}
            onInputChange={handleInputChange}
            onRequiredChecked={onRequiredChecked}
            onSelectChange={handleSelectChange}
            resetSelect={resetSelect}
            dataSources={dataSources}
            businessCategories={businessCategories}
            ccpaPITags={CCPA_PI_TAGS}
            shares={form.shares}
            buyers={form.buyers}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(DataPointGroups);
