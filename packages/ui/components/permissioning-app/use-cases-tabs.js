/* eslint-disable react/prop-types */
import React, {useState, useEffect} from 'react';
import {withRouter} from 'react-router';
import PropTypes from 'prop-types';
import capitalize from 'lodash/capitalize';
import {Box, Tabs, Tab, Text, Markdown} from 'grommet';
import styled from 'styled-components';
import UseCase from './use-case';
import ConfirmModal from '../../modals/confirm';
import FormattedText from '../formatted-text';

const tabs = ['optional', 'core-services'];

const CustomTab = styled(Tab).attrs(({active}) => ({
  color: active ? 'primary' : 'dark-2',
}))`
  padding: 24px 15px 24px 36px;
  &:hover {
    color: ${props => props.theme.global.colors.primary};
  }
  transition: 0.2s all;
`;

function UseCasesTabs({useCases, onToggle, match, history}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const locationIndex = tabs.findIndex(tab => tab === match.params.tab);
  useEffect(() => {
    setActiveIndex(locationIndex < 0 ? 0 : locationIndex);
  }, [locationIndex]);
  const onActive = i => {
    setActiveIndex(i);
    history.push(`/history/${tabs[i]}`);
  };
  const [useCaseModal, setUseCaseModal] = useState(null);
  return (
    <Tabs justify="start">
      {tabs.map(title => (
        <CustomTab
          key={title}
          onActive={onActive}
          activeIndex={activeIndex}
          plain
          title={
            <Text weight={500} size="large">
              {capitalize(title.split('-').join(' '))}
            </Text>
          }
        >
          <Box border={{side: 'top', color: 'light-2'}}>
            <Box>
              {useCases.map((useCase, i) => (
                <UseCase
                  name={useCase.name}
                  shortDescription={useCase.shortDescription}
                  description={useCase.longDescription}
                  dataPointGroups={useCase.dataPointGroups}
                  optedIn={useCase.optedIn}
                  fetching={useCase.fetching}
                  handleToggleChange={() =>
                    useCase.optedIn
                      ? onToggle(useCase)
                      : setUseCaseModal(useCase)
                  }
                  txDetailsParams={useCase.txDetailsParams}
                  required={useCase.required}
                  warning={useCase.warning}
                  isLast={i === useCases.length - 1}
                />
              ))}
            </Box>
            {useCaseModal && (
              <ConfirmModal
                confirmText="Opt-in"
                cancelText="Nevermind"
                onDismiss={() => setUseCaseModal(null)}
                onConfirm={() => {
                  onToggle(useCaseModal);
                  setUseCaseModal(null);
                }}
                renderHeader={() => (
                  <FormattedText
                    size="xlarge"
                    weight="500"
                    margin={{bottom: 'small'}}
                    id="member-removal-modal-header"
                    defaultMessage="Important information"
                  />
                )}
                renderBody={() => (
                  <FormattedText
                    id="member-removal-modal-body"
                    defaultMessage={`You're about to **allow** us to use your data for ${useCaseModal.name}`}
                    as={Markdown}
                  />
                )}
              />
            )}
          </Box>
        </CustomTab>
      ))}
    </Tabs>
  );
}

UseCasesTabs.defaultProps = {
  useCases: [],
};
UseCasesTabs.propTypes = {
  onToggle: PropTypes.func.isRequired,
  useCases: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      description: PropTypes.string,
      shortDescription: PropTypes.string.isRequired,
      handleToggleChange: PropTypes.func.isRequired,
      optedIn: PropTypes.bool.isRequired,
      dataPointGroups: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.string,
          name: PropTypes.string,
          description: PropTypes.string,
        }),
      ).isRequired,
    }),
  ),
};

export default withRouter(UseCasesTabs);
