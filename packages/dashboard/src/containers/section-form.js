import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import Content from '@datawallet/ui/components/dashboard/content';
import SectionForm from '@datawallet/ui/screens/admin/configure/section-form';
import Back from '@datawallet/ui/components/back';
import Company from '../state/company';

const SECTION_TITLES = ['How we use your data', 'Your data', 'Data sources'];

function SectionFormContainer({
  match: {
    params: {sectionId},
  },
  history: {push: redirect},
  backURL,
}) {
  const {company, editPersonalization} = Company.useContainer();
  const [sectionForm, setSectionForm] = useState({description: ''});

  useEffect(() => {
    setSectionForm({
      description: R.path(['personalization', 'sections', sectionId], company),
    });
  }, [company, sectionId]);

  const onInputChange = evt => {
    setSectionForm({description: evt.target.value});
  };

  const onSubmit = () => {
    const personalizations = R.assocPath(
      ['sections', sectionId],
      sectionForm.description,
      company.personalization,
    );

    editPersonalization({id: company.id, personalizations});
    redirect(backURL);
  };

  return (
    <Content>
      <Back url={backURL} />
      <SectionForm
        onInputChange={onInputChange}
        onSubmit={onSubmit}
        title={SECTION_TITLES[sectionId]}
        {...sectionForm}
      />
    </Content>
  );
}

export default withRouter(SectionFormContainer);
