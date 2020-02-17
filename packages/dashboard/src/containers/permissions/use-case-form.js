import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import UseCaseForm from '@datawallet/ui/screens/admin/configure/create-use-case';
import Back from '@datawallet/ui/components/back';
import DataPointGroups from '../../state/data-point-groups';
import UseCaseContainer from '../../state/use-cases';
import Notification from '../../state/notifications';

function UseCase({
  match: {
    params: {useCaseCategoryId, useCaseId},
  },
  history: {push: redirect},
}) {
  const {
    fetchUseCase,
    createUseCase,
    editUseCase,
  } = UseCaseContainer.useContainer();
  const {notify} = Notification.useContainer();

  const {
    dataPointGroups,
    fetchDataPointGroups,
  } = DataPointGroups.useContainer();

  const [form, setForm] = useState({
    id: null,
    title: '',
    shortDescription: '',
    longDescription: '',
    optInByDefault: false,
    warningMessage: '',
    requiredMessage: '',
    selectedDataPointGroups: [],
  });

  useEffect(() => {
    const getUseCase = async () => {
      const result = await fetchUseCase({id: useCaseId, useCaseCategoryId});
      setForm({
        ...result,
        selectedDataPointGroups: result.dataPointGroups.map(dp => ({
          value: dp.id,
          label: dp.title,
        })),
      });
    };
    getUseCase();
  }, [fetchUseCase, useCaseId, useCaseCategoryId]);
  useEffect(() => {
    fetchDataPointGroups();
  }, [fetchDataPointGroups]);

  const handleMessageChange = ({name, isMessageSet}) => {
    setForm({...form, [name]: isMessageSet ? form[name] : ''});
  };

  const handleInputChange = evt => {
    setForm({...form, [evt.target.name]: evt.target.value});
  };

  const handleToggleChange = value => {
    setForm({...form, optInByDefault: value});
  };

  const handleSelectChange = values => {
    setForm({...form, selectedDataPointGroups: values});
  };
  const handleSubmit = async () => {
    const {selectedDataPointGroups} = form;
    const dpg = selectedDataPointGroups
      ? selectedDataPointGroups.map(d => ({id: d.value}))
      : [];

    if (form.id) {
      await editUseCase({...form, dataPointGroups: dpg});
      notify({message: 'Use case edited successfully!', type: 'SUCCESS'});
      return redirect(
        `/data-mapping/permissions/use-case-categories/${useCaseCategoryId}/use-cases`,
      );
    }
    await createUseCase({
      ...form,
      useCaseCategoryId,
      dataPointGroups: dpg,
    });
    notify({message: 'Use case added successfully!', type: 'SUCCESS'});
    return redirect(
      `/data-mapping/permissions/use-case-categories/${useCaseCategoryId}/use-cases`,
    );
  };

  return (
    <Content>
      <Back
        url={`/data-mapping/permissions/use-case-categories/${useCaseCategoryId}/use-cases`}
      />

      <UseCaseForm
        {...form}
        dataPointGroups={dataPointGroups}
        onToggleChange={handleToggleChange}
        onSelectChange={handleSelectChange}
        onInputChange={handleInputChange}
        onSubmit={handleSubmit}
        onMessageChange={handleMessageChange}
      />
    </Content>
  );
}

export default withRouter(UseCase);
