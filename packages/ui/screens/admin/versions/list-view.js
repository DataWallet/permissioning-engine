/* eslint-disable react/forbid-prop-types */
import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {withRouter} from 'react-router';
import {Box, Text} from 'grommet';
import keys from 'lodash/keys';
import DefaultPopoverMenu from '../../../components/popover-menu';
import FormattedText from '../../../components/formatted-text';

import ConfirmModal from '../../../modals/confirm';

// eslint-disable-next-line react/prop-types
const ListView = ({history: {push: redirect}, data, onRestoreClick}) => {
  const [confirm, setConfirmModalOpen] = useState(null);
  const [selectedVersionId, setSelectedVersionId] = useState(null);
  const dataKeys = keys(data);
  if (dataKeys.length === 0) {
    return (
      <Box pad={{horizontal: 'large', vertical: 'large'}}>
        <Text size="large"> No deployments yet! </Text>
      </Box>
    );
  }
  return (
    <>
      {dataKeys
        .sort((a, b) => {
          if (data[b].current === data[a].current) {
            return (
              new Date(data[b].createdAt).getTime() -
              new Date(data[a].createdAt).getTime()
            );
          }
          return data[b].current - data[a].current;
        })
        .map((key, i) => {
          const dataObj = data[key];
          const menuItems = [
            {
              label: 'View',
              onClick: () => redirect(`/version-view/${dataObj.id}`),
            },
          ];
          if (!dataObj.current) {
            menuItems.push({
              label: 'Restore',
              onClick: () => {
                setConfirmModalOpen(true);
                setSelectedVersionId(dataObj.id);
              },
            });
          }
          return (
            <Box
              key={key}
              border={
                i < dataKeys.length - 1
                  ? {side: 'bottom', color: 'light-2'}
                  : null
              }
            >
              <Box pad={{vertical: 'large', horizontal: 'large'}}>
                <Box
                  direction="row-responsive"
                  justify="between"
                  gap="medium"
                  flex={{grow: 1}}
                >
                  <Box gap="small" flex={{shrink: 1}}>
                    <Box direction="row" gap="medium">
                      <Text weight={500} size="large">
                        Version {dataObj.id}
                      </Text>
                      {dataObj.current && (
                        <Text color="primary" size="large" weight={500}>
                          Deployed
                        </Text>
                      )}
                    </Box>
                    <Text color="dark-2" size="large" truncate>
                      {dataObj.description
                        ? dataObj.description
                        : 'No deployment message'}
                    </Text>
                  </Box>
                  <Box flex={{grow: 0, shrink: 0}} direction="row" gap="xlarge">
                    <Text color="dark-2" size="large">
                      {new Date(dataObj.createdAt).toLocaleString()}
                    </Text>
                    <Box>
                      <DefaultPopoverMenu items={menuItems} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
      {confirm && (
        <ConfirmModal
          onConfirm={() => {
            onRestoreClick({id: selectedVersionId});
            setConfirmModalOpen(null);
          }}
          renderHeader={() => (
            <Box>
              <FormattedText
                size="xxlarge"
                weight="500"
                margin={{bottom: 'xsmall'}}
                id="warning-confirmation.title"
                defaultMessage="Are you sure you want to restore this version?"
              />
            </Box>
          )}
          renderBody={() => (
            <Box>
              <FormattedText
                size="large"
                weight="500"
                color="dark-2"
                margin={{bottom: 'xsmall'}}
                id="warning-confirmation.subtitle"
                defaultMessage="Any unsaved work will be lost!"
              />
            </Box>
          )}
          onDismiss={() => setConfirmModalOpen(null)}
          alert
        />
      )}
    </>
  );
};

ListView.defaultProps = {
  data: {},
};

ListView.propTypes = {
  data: PropTypes.object,
};

export default withRouter(ListView);
