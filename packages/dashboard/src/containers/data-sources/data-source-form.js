import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import DataSourceForm from '@datawallet/ui/screens/admin/configure/create-data-source';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import DataSourcesState from '../../state/data-sources';
import Notification from '../../state/notifications';

const DEFAULT_FORM = {id: null, title: '', description: ''};

function DataSourceFormContainer({
  match: {
    params: {dataSourceId},
  },
  history: {push: redirect},
}) {
  const {
    dataSources,
    createDataSource,
    editDataSource,
  } = DataSourcesState.useContainer();

  const [form, setForm] = useState(DEFAULT_FORM);

  const resetForm = () => {
    setForm(DEFAULT_FORM);
  };

  const {notify} = Notification.useContainer();

  useEffect(() => {
    setForm(dataSources[dataSourceId] || DEFAULT_FORM);
  }, [dataSources, dataSourceId]);

  const onSubmitDataSource = () => {
    const {id} = form;
    if (id) {
      editDataSource(form);
      notify({message: 'Data source edited successfully!', type: 'SUCCESS'});
    } else {
      createDataSource(form);
      notify({message: 'Data source added successfully!', type: 'SUCCESS'});
    }
    resetForm();
    redirect('/data-sources');
  };

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  return (
    <Content>
      <Back url="/data-mapping/data-sources" />
      <RoundedBox
        render={() => (
          <DataSourceForm
            {...form}
            onSubmit={onSubmitDataSource}
            onInputChange={handleInputChange}
          />
        )}
      />
    </Content>
  );
}

export default withRouter(DataSourceFormContainer);
