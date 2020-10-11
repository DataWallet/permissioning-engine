import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {Box, ThemeContext, Text} from 'grommet';
import {Clear, Edit} from 'grommet-icons';
import DownloadSvg from '../../svg/download.svg';
import TrashSvg from '../../svg/trash.svg';
import RoundedBox from '../../components/rounded-box';
import Button from '../../components/button';
import Checkbox from '../../components/check-box';
import FormattedText from '../../components/formatted-text';
import Content from '../../components/permissioning-app/content';

export const requestTypeToIconElem = requestType => {
  switch (requestType) {
    case ACTIONS.DOWNLOAD:
    case ACTIONS.LOOKUP:
      return DownloadSvg;
    case ACTIONS.DELETE:
      return TrashSvg;
    case ACTIONS.DO_NOT_SELL:
      return Clear;
    case ACTIONS.RECTIFY:
      return Edit;
    default:
      return null;
  }
};

const requestTypeToButtonText = requestType => {
  switch (requestType) {
    case ACTIONS.DOWNLOAD:
    case ACTIONS.LOOKUP:
      return 'Request Data';
    case ACTIONS.DELETE:
      return 'Delete';
    case ACTIONS.DO_NOT_SELL:
      return 'Do Not Sell';
    case ACTIONS.RECTIFY:
      return 'Rectify';
    default:
      return null;
  }
};

export const requestTypeToText = requestType => {
  switch (requestType) {
    case ACTIONS.DOWNLOAD:
      return {title: 'Request a copy of your data'};
    case ACTIONS.LOOKUP:
      return {title: 'Request a copy of your data categories'};
    case ACTIONS.DELETE:
      return {title: 'Delete your data'};
    case ACTIONS.DO_NOT_SELL:
      return {title: 'Do not sell my data'};
    case ACTIONS.RECTIFY:
      return {title: 'Request a data rectification'};
    default:
      return null;
  }
};

export default function RequestData({
  companyName,
  dataPointGroups,
  onDataPointChange,
  onSubmit,
  requestType,
  fetching,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const selectedIds = dataPointGroups.filter(x => x.selected).map(x => x.id);
  const isDeletionRequest =
    requestType && requestType.toLowerCase() === 'delete';
  const Icon = requestTypeToIconElem(requestType);
  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
        render={() => (
          <Box>
            <Box
              gap="small"
              pad={{horizontal: 'large', vertical: 'large'}}
              align="center"
              border={{side: 'bottom', color: 'light-6'}}
            >
              <Box width="45px" height="45px" color="primary">
                <Icon color={globalTheme.colors.primary} />
              </Box>
              <FormattedText
                id="explore.title"
                defaultMessage={requestTypeToText(requestType).title}
                size="xxlarge"
                weight={500}
              />
              <FormattedText
                id="explore.subtitle"
                defaultMessage="Control how your data is used by {companyName}"
                size="large"
                values={{companyName}}
                color="dark-2"
                textAlign="center"
              />
            </Box>
            <Box>
              {dataPointGroups.length === 0 && (
                <Box pad={{vertical: 'large', horizontal: 'large'}}>
                  <FormattedText
                    id={
                      isDeletionRequest
                        ? 'explore.no-optional-data'
                        : 'explore.no-data'
                    }
                    defaultMessage={
                      isDeletionRequest
                        ? 'No data objects can be deleted because they are all required for core services.'
                        : 'There are no data objects.'
                    }
                    size="large"
                    color="dark-2"
                  />
                </Box>
              )}
              {dataPointGroups.map(
                ({id, name, description, selected}, index) => (
                  <Box
                    key={id}
                    pad={{horizontal: 'large', vertical: 'large'}}
                    direction="row"
                    justify="between"
                    border={{
                      side: 'bottom',
                      color: 'light-6',
                      style:
                        index === dataPointGroups.length - 1
                          ? 'hidden'
                          : 'solid',
                    }}
                  >
                    <Box gap="small" flex={{grow: 1, shrink: 1}} basis="0%">
                      <Text weight={500} size="xlarge">
                        {name}
                      </Text>
                      <Text weight={400} color="dark-2">
                        {description}
                      </Text>
                    </Box>
                    <Box justify="end">
                      <Checkbox
                        onChange={() => onDataPointChange(id)}
                        checked={selected}
                        color="primary"
                      />
                    </Box>
                  </Box>
                ),
              )}
            </Box>
            <Box
              align="end"
              pad={{vertical: 'large', horizontal: 'large'}}
              border={{side: 'top', color: 'light-6'}}
            >
              <Box width={{min: '136px'}}>
                <Button
                  onClick={() => onSubmit(selectedIds)}
                  disabled={selectedIds.length === 0 || fetching}
                  background={requestType === 'Download' ? 'primary' : 'alert'}
                  style={{whiteSpace: 'nowrap'}}
                  pad={{horizontal: 'small'}}
                  width={{min: 'fit-content'}}
                  label={
                    <FormattedText
                      id="download.continue-btn"
                      defaultMessage={requestTypeToButtonText(requestType)}
                      weight={500}
                      size="large"
                      color="white"
                    />
                  }
                />
              </Box>
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}

RequestData.defaultProps = {
  companyName: '',
};
RequestData.propTypes = {
  companyName: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  onDataPointChange: PropTypes.func.isRequired,
  fetching: PropTypes.bool.isRequired,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      selected: PropTypes.bool.isRequired,
    }),
  ).isRequired,
  requestType: PropTypes.string.isRequired,
};
