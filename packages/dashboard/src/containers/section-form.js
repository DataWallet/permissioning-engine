import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import SectionForm from '@datawallet/ui/screens/admin/configure/section-form';
import Back from '@datawallet/ui/components/back';
import Company from '../state/company';

function SectionFormContainer({
  match: {
    params: {sectionId},
  },
  history: {push: redirect},
}) {
  const {company, editPersonalization} = Company.useContainer();
  const [sectionForm, setSectionForm] = useState({description: ''});

  useEffect(() => {
    setSectionForm({
      description: company && company.personalization.sections[sectionId],
    });
  }, [company, sectionId]);

  const onInputChange = evt => {
    setSectionForm({description: evt.target.value});
  };

  const onSubmit = () => {
    const personalizations = {...company.personalization};
    personalizations.sections[sectionId] = sectionForm.description;

    editPersonalization({id: company.id, personalizations});
    redirect('/data');
  };

  return (
    <Content>
      <Back url="/data" />
      <SectionForm
        onInputChange={onInputChange}
        onSubmit={onSubmit}
        name="Your data"
        {...sectionForm}
      />
    </Content>
  );
}

export default withRouter(SectionFormContainer);
