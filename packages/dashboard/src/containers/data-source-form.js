import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import DataSourceForm from '@datawallet/ui/screens/admin/configure/create-data-source';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';
import DataSourcesState from '../state/data-sources';

const DEFAULT_FORM = {id: null, name: '', description: ''};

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

  const selectedDataSource = (dataSources || []).find(
    ds => ds.id === dataSourceId,
  );

  useEffect(() => {
    setForm(selectedDataSource || DEFAULT_FORM);
  }, [selectedDataSource]);

  const onSubmitDataSource = () => {
    const {id} = form;
    if (id) {
      editDataSource(form);
    } else {
      createDataSource(form);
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
