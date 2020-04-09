import React, {useEffect, useCallback} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import DataBox from '@datawallet/ui/screens/admin/configure/data-box';
import withLayout from '../layout';
import DataPointGroups from '../../state/data-point-groups';
import DataDisplayOrder from '../../state/data-display-order';
import Company from '../../state/company';
import DataObjectContainer from './data-object-form';
import SectionFormContainer from '../section-form';
import Notification from '../../state/notifications';

function DataObjects({history: {push: redirect}}) {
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

  const onDataDragEnd = useCallback(
    ({dataKey, list}) => {
      editDataDisplayOrder({companyId: company.id, list, dataKey});
      notify({
        message: 'Display order changed successfully!',
        type: 'SUCCESS',
      });
    },
    [company.id, editDataDisplayOrder, notify],
  );

  return (
    <>
      <Route
        exact
        path="/data-mapping/data-objects"
        render={withLayout(
          useCallback(
            () => (
              <Content>
                <Configure
                  configBoxId={2}
                  data={dataPointGroups}
                  fetching={
                    !dataDisplayOrder ||
                    !dataDisplayOrder.dataPointGroups.length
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
                  onDataEditClick={({id}) =>
                    redirect(`/data-mapping/data-objects/form/${id}`)
                  }
                  onDataDeleteClick={({id}) => {
                    deleteDataPointGroups({id});
                    notify({
                      message: 'Data object deleted successfuly!',
                      type: 'SUCCESS',
                    });
                  }}
                  sectionTitle="Your data"
                  onSectionEditClick={() =>
                    redirect(`/data-mapping/data-objects/section/1`)
                  }
                  sectionDescription={R.path(
                    ['personalization', 'sections', 1],
                    company,
                  )}
                  translationId="data-point-groups"
                  addBtnConfig={{
                    title: 'New data object',
                    onClick: () => redirect(`/data-mapping/data-objects/form`),
                  }}
                  tipText="Data objects are something maybe but you would put a database in a fish bowl."
                />
              </Content>
            ),
            [
              company,
              dataDisplayOrder,
              dataPointGroups,
              deleteDataPointGroups,
              notify,
              onDataDragEnd,
              redirect,
            ],
          ),
        )}
      />
      <Route
        exact
        path="/data-mapping/data-objects/section/:sectionId"
        render={() => (
          <SectionFormContainer backURL="/data-mapping/data-objects" />
        )}
      />
      <Route
        exact
        path="/data-mapping/data-objects/form"
        render={DataObjectContainer}
      />
      <Route
        exact
        path="/data-mapping/data-objects/form/:dataPointGroupsId"
        render={DataObjectContainer}
      />
    </>
  );
}

export default withRouter(DataObjects);
