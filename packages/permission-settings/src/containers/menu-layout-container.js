import React, {useEffect} from 'react';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import {STATUSES} from '@datawallet/constants/cosmos';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';
import Requests from '../state/requests';
import UseCaseCategories from '../state/use-case-categories';
import User from '../state/user';

let exitLink;
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/with-account`;
}

function WithLayout({children}) {
  const {emails} = User.useContainer();
  const {requests, fetch: fetchRequests} = Requests.useContainer();
  const {categories, fetch: fetchCategories} = UseCaseCategories.useContainer();

  useEffect(() => {
    fetchCategories();
    fetchRequests();
  }, []); // eslint-disable-line

  const pendingRequests = (requests || []).filter(
    ({status}) => status === STATUSES.PENDING,
  );

  return (
    <Layout
      email={emails[0]}
      pendingRequests={pendingRequests.length}
      useCaseCategories={categories.length}
      onCloseApp={() => {
        window.location.href = exitLink;
      }}
    >
      {children}
    </Layout>
  );
}

export default WithLayout;
