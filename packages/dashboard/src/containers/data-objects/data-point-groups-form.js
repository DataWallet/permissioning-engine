import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import Content from '@datawallet/ui/components/dashboard/content';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import DataPointGroupsState from '../../state/data-point-groups';
import DataSourcesState from '../../state/data-sources';
import Notification from '../../state/notifications';

const DEFAULT_FORM = {
  id: null,
  title: '',
  description: '',
  externalId: '',
  ccpaPITag: '',
  selectedDataSources: [],
  optInByDefault: false,
  warningMessage: null,
  requiredMessage: null,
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

  const {dataSources, fetchDataSources} = DataSourcesState.useContainer();
  const {notify} = Notification.useContainer();

  const [form, setForm] = useState(DEFAULT_FORM);

  const resetForm = () => {
    setForm(DEFAULT_FORM);
  };

  useEffect(() => {
    const dpg = dataPointGroups[dataPointGroupsId];
    const filledForm = dpg
      ? {
          ...dpg,
          selectedDataSources: dpg.dataSources.map(ds => ({
            value: ds.id,
            label: ds.title,
          })),
        }
      : DEFAULT_FORM;
    setForm(filledForm);
  }, [dataPointGroups, dataPointGroupsId]);

  useEffect(() => {
    fetchDataSources();
  }, [fetchDataSources]);

  const handleSelectChange = values => {
    setForm({...form, selectedDataSources: values});
  };

  const onSubmitDataPointGroups = () => {
    const {id, selectedDataSources} = form;
    const ds = selectedDataSources
      ? selectedDataSources.map(d => ({id: d.value}))
      : [];
    if (id) {
      editDataPointGroups({...form, dataSources: ds});
      notify({message: 'Data object edited successfully!', type: 'SUCCESS'});
    } else {
      createDataPointGroups({...form, dataSources: ds});
      notify({message: 'Data object added successfully!', type: 'SUCCESS'});
    }
    resetForm();
    redirect('/data-objects');
  };

  const handleInputChange = evt => {
    setForm(R.mergeLeft({[evt.target.name]: evt.target.value}));
  };

  return (
    <Content>
      <Back url="/data-objects" />
      <RoundedBox
        render={() => (
          <DataObjectForm
            {...form}
            onSubmit={onSubmitDataPointGroups}
            onInputChange={handleInputChange}
            onSelectChange={handleSelectChange}
            dataSources={dataSources}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(DataPointGroups);
