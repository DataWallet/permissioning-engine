import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import DataPointsGroupState from '../state/data-points-group';

const DEFAULT_FORM = {id: null, title: '', description: '', dataObjectId: ''};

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

  const [form, setForm] = useState(DEFAULT_FORM);

  const resetForm = () => {
    setForm(DEFAULT_FORM);
  };

  const selectedDataPointsGroup = (dataPoints || []).find(
    dp => dp.id === dataPointsGroupId,
  );

  useEffect(() => {
    setForm(selectedDataPointsGroup || DEFAULT_FORM);
  }, [selectedDataPointsGroup]);

  const onSubmitDataPointsGroup = () => {
    const {id} = form;
    if (id) {
      editDataPointsGroup(form);
    } else {
      createDataPointsGroup(form);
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
            onSubmit={onSubmitDataPointsGroup}
            onInputChange={handleInputChange}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(DataPointsGroup);
