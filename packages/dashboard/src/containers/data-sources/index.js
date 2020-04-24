import React, {useEffect, useCallback} from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import * as R from 'ramda';
import {Grommet} from 'grommet';
import Configure from '@datawallet/ui/screens/admin/configure';
import Content from '@datawallet/ui/components/dashboard/content';
import DataBox from '@datawallet/ui/screens/admin/configure/data-box';
import withLayout from '../layout';
import DataSourceFormContainer from './data-source-form';
import DataSourcesState from '../../state/data-sources';
import DataDisplayOrder from '../../state/data-display-order';
import Company from '../../state/company';
import Theme from '../../state/theme';
import SectionFormContainer from '../section-form';
import Notification from '../../state/notifications';

import(/* webpackPrefetch: true */ './data-source-form');

function DataSources({history: {push: redirect}}) {
  const {company} = Company.useContainer();
  const {revampedTheme} = Theme.useContainer();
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

  const onDataDragEnd = useCallback(
    ({dataKey, list}) => {
      editDataDisplayOrder({companyId: company.id, list, dataKey});
      notify({message: 'Display order changed successfully!', type: 'SUCCESS'});
    },
    [company.id, editDataDisplayOrder, notify],
  );

  return (
    <Grommet theme={revampedTheme}>
      <Route
        exact
        path="/data-mapping/data-sources"
        render={withLayout(
          useCallback(
            () => (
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
                  onSectionEditClick={() =>
                    redirect(`/data-mapping/data-sources/section/2`)
                  }
                  onDataEditClick={({id}) =>
                    redirect(`/data-mapping/data-sources/form/${id}`)
                  }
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
                    onClick: () => redirect(`/data-mapping/data-sources/form`),
                  }}
                  tipText="Where do we get your data"
                />
              </Content>
            ),
            [
              company,
              dataDisplayOrder,
              dataSources,
              deleteDataSource,
              notify,
              onDataDragEnd,
              redirect,
            ],
          ),
        )}
      />
      <Route
        exact
        path="/data-mapping/data-sources/section/:sectionId"
        render={() => (
          <SectionFormContainer backURL="/data-mapping/data-sources" />
        )}
      />
      <Route
        exact
        path="/data-mapping/data-sources/form"
        render={DataSourceFormContainer}
      />
      <Route
        exact
        path="/data-mapping/data-sources/form/:dataSourceId"
        render={DataSourceFormContainer}
      />
    </Grommet>
  );
}

export default withRouter(DataSources);
