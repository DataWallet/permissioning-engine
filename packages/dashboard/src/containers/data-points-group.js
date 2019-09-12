import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import DataPointsGroupState from '../state/data-points-group';

function DataPointsGroup({
  match: {
    params: {dataPointsGroupId},
  },
  history: {push: redirect},
}) {
  const {
    dataPoints,
    createDataPointsGroup,
    editDataPointsGroup,
  } = DataPointsGroupState.useContainer();
  const [form, setForm] = useState({id: null, title: '', description: ''});

  const resetForm = () => {
    setForm({id: null, title: '', description: ''});
  };

  useEffect(() => {
    if (dataPoints && !form.id && dataPointsGroupId) {
      const selectedDataPointsGroup = dataPoints.find(
        dp => dp.id === dataPointsGroupId,
      );
      setForm(selectedDataPointsGroup);
    }
  });

  const onSubmitDataPointsGroup = () => {
    const {id} = form;
    if (id) {
      editDataPointsGroup(form);
    } else {
      createDataPointsGroup(form);
    }
    resetForm();
    redirect('/data/use-case-categories');
  };

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  return (
    <Content>
      <Back url="/data/use-case-categories" />
      <RoundedBox
        render={() => (
          <DataObjectForm
            {...form}
            onSubmit={onSubmitDataPointsGroup}
            onInputChange={handleInputChange}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(DataPointsGroup);
