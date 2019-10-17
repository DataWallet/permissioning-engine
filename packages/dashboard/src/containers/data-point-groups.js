import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import DataPointGroupsState from '../state/data-point-groups';

const DEFAULT_FORM = {id: null, title: '', description: '', dataObjectId: ''};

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

  const [form, setForm] = useState(DEFAULT_FORM);

  const resetForm = () => {
    setForm(DEFAULT_FORM);
  };

  useEffect(() => {
    setForm(dataPointGroups[dataPointGroupsId] || DEFAULT_FORM);
  }, [dataPointGroups, dataPointGroupsId]);

  const onSubmitDataPointGroups = () => {
    const {id} = form;
    if (id) {
      editDataPointGroups(form);
    } else {
      createDataPointGroups(form);
    }
    resetForm();
    redirect('/data');
  };

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  return (
    <Content>
      <Back url="/data" />
      <RoundedBox
        render={() => (
          <DataObjectForm
            {...form}
            onSubmit={onSubmitDataPointGroups}
            onInputChange={handleInputChange}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(DataPointGroups);
