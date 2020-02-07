import React, {useEffect} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import DataBox from '@datawallet/ui/screens/admin/configure/data-box';
import DataPointGroups from '../../state/data-point-groups';
import DataDisplayOrder from '../../state/data-display-order';
import User from '../../state/user';
import Company from '../../state/company';
import DataPointGroupsContainer from './data-point-groups-form';
import SectionFormContainer from '../section-form';
import Notification from '../../state/notifications';

function DataObjects({history: {push: redirect}}) {
  const {user} = User.useContainer();
  const {company} = Company.useContainer();
  const {
    dataPointGroups,
    fetchDataPointGroups,
    deleteDataPointGroups,
  } = DataPointGroups.useContainer();
  const {
    dataDisplayOrder,
    editDataDisplayOrder,
    fetchDataDisplayOrder,
  } = DataDisplayOrder.useContainer();
  const {notify} = Notification.useContainer();

  useEffect(() => {
    fetchDataPointGroups();
    fetchDataDisplayOrder();
  }, [fetchDataPointGroups, fetchDataDisplayOrder]);

  const onDataDragEnd = ({dataKey, list}) => {
    editDataDisplayOrder({companyId: company.id, list, dataKey});
    notify({
      message: 'Display order changed successfully!',
      type: 'SUCCESS',
    });
  };

  return (
    <>
      <Route
        exact
        path="/data-objects"
        render={() => (
          <Layout
            email={user && user.email}
            companyPlan={company && company.planId}
            companyName={company && company.name}
          >
            <Content>
              <Configure
                configBoxId={2}
                data={dataPointGroups}
                fetching={
                  !dataDisplayOrder || !dataDisplayOrder.dataPointGroups.length
                }
                dataComponent={props => (
                  <DataBox
                    deleteConfirmationText="Are you sure you want to delete this data object?"
                    {...props}
                  />
                )}
                dataDisplayOrder={
                  dataDisplayOrder ? dataDisplayOrder.dataPointGroups : []
                }
                onDataDragEnd={onDataDragEnd}
                dataKey="dataPointGroups"
                onDataEditClick={({id}) => redirect(`/data-objects/form/${id}`)}
                onDataDeleteClick={({id}) => {
                  deleteDataPointGroups({id});
                  notify({
                    message: 'Data object deleted successfuly!',
                    type: 'SUCCESS',
                  });
                }}
                sectionTitle="Your data"
                onSectionEditClick={() => redirect(`/data-objects/section/1`)}
                sectionDescription={R.path(
                  ['personalization', 'sections', 1],
                  company,
                )}
                translationId="data-point-groups"
                addBtnConfig={{
                  title: 'New data object',
                  onClick: () => redirect(`/data-objects/form`),
                }}
                tipText="Data objects are something maybe but you would put a database in a fish bowl."
              />
            </Content>
          </Layout>
        )}
      />
      <Route
        exact
        path="/data-objects/section/:sectionId"
        render={() => <SectionFormContainer backURL="/data-objects" />}
      />
      <Route
        exact
        path="/data-objects/form"
        render={DataPointGroupsContainer}
      />
      <Route
        exact
        path="/data-objects/form/:dataPointGroupsId"
        render={DataPointGroupsContainer}
      />
    </>
  );
}

export default withRouter(DataObjects);
