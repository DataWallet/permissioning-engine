import React, {useEffect} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import DataBox from '@datawallet/ui/screens/admin/configure/data-box';
import DataSourceFormContainer from './data-source-form';
import DataSourcesState from '../../state/data-sources';
import DataDisplayOrder from '../../state/data-display-order';
import User from '../../state/user';
import Company from '../../state/company';
import SectionFormContainer from '../section-form';
import Notification from '../../state/notifications';

function DataSources({history: {push: redirect}}) {
  const {user} = User.useContainer();
  const {company} = Company.useContainer();
  const {
    dataSources,
    fetchDataSources,
    deleteDataSource,
  } = DataSourcesState.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
    fetchDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {notify} = Notification.useContainer();

  useEffect(() => {
    fetchDataSources();
    fetchDataDisplayOrder();
  }, [fetchDataSources, fetchDataDisplayOrder]);

  const onDataDragEnd = ({dataKey, list}) => {
    editDataDisplayOrder({companyId: company.id, list, dataKey});
    notify({message: 'Display order changed successfully!', type: 'SUCCESS'});
  };

  return (
    <>
      <Route
        exact
        path="/data-sources"
        render={() => (
          <Layout
            email={user && user.email}
            companyPlan={company && company.planId}
            companyName={company && company.name}
          >
            <Content>
              <Configure
                configBoxId={3}
                data={dataSources}
                fetching={
                  !dataDisplayOrder || !dataDisplayOrder.dataSources.length
                }
                dataComponent={props => (
                  <DataBox
                    deleteConfirmationText="Are you sure you want to delete this data source?"
                    {...props}
                  />
                )}
                dataDisplayOrder={
                  dataDisplayOrder ? dataDisplayOrder.dataSources : []
                }
                onDataDragEnd={onDataDragEnd}
                dataKey="dataSources"
                onSectionEditClick={() => redirect(`/data-sources/section/2`)}
                onDataEditClick={({id}) => redirect(`/data-sources/form/${id}`)}
                onDataDeleteClick={({id}) => {
                  deleteDataSource({id});
                  notify({
                    message: 'Data source deleted successfuly!',
                    type: 'SUCCESS',
                  });
                }}
                sectionTitle="Data sources"
                sectionDescription={R.path(
                  ['personalization', 'sections', 2],
                  company,
                )}
                translationId="data-sources"
                addBtnConfig={{
                  title: 'New data source',
                  onClick: () => redirect(`/data-sources/form`),
                }}
                tipText="Where do we get your data"
              />
            </Content>
          </Layout>
        )}
      />
      <Route
        exact
        path="/data-sources/section/:sectionId"
        render={() => <SectionFormContainer backURL="/data-sources" />}
      />
      <Route exact path="/data-sources/form" render={DataSourceFormContainer} />
      <Route
        exact
        path="/data-sources/form/:dataSourceId"
        render={DataSourceFormContainer}
      />
    </>
  );
}

export default withRouter(DataSources);
