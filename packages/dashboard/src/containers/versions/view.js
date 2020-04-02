import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router';
import Content from '@datawallet/ui/components/dashboard/content';
import Back from '@datawallet/ui/components/back';
import View from '@datawallet/ui/screens/admin/versions/view';

import * as R from 'ramda';

import DraftState from '../../state/draft';
import Company from '../../state/company';

function ViewContainer({
  match: {
    params: {id},
  },
}) {
  const {drafts, fetchDrafts} = DraftState.useContainer();
  const {company} = Company.useContainer();
  const [selectedVersion, setSelectedVersion] = useState({});

  useEffect(() => {
    if (company && !R.keys(drafts).length) {
      fetchDrafts({companyId: company.id});
    }
  }, [drafts, company, fetchDrafts]);

  useEffect(() => {
    setSelectedVersion(drafts[id]);
  }, [drafts, id]);

  return (
    <Content>
      <Back url="/settings/deploy/versions" />
      <View version={selectedVersion} />
    </Content>
  );
}

export default withRouter(ViewContainer);
