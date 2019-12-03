/* eslint-disable react/prop-types */
import React, {useState, useEffect} from 'react';
import {withRouter} from 'react-router';
import PropTypes from 'prop-types';
import capitalize from 'lodash/capitalize';
import lowerCase from 'lodash/lowerCase';
import {Box, Button, Tabs, Tab, Text, Markdown} from 'grommet';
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

function UseCasesTabs({
  useCases,
  onToggle,
  match: {
    params: {tabOrUseCaseId},
  },
  history,
  categoryId,
}) {
  const [filteredUseCases, setFilteredUseCases] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  let locationIndex = tabs.findIndex(tab => tab === tabOrUseCaseId);
  if (tabOrUseCaseId && locationIndex === -1) {
    const highlightedUseCase = useCases.find(
      x => x.publicId === tabOrUseCaseId,
    );
    if (highlightedUseCase) {
      locationIndex = highlightedUseCase.requiredMessage ? 1 : 0;
    }
  }

  useEffect(() => {
    setActiveIndex(locationIndex < 0 ? 0 : locationIndex);
  }, [locationIndex]);
  useEffect(() => {
    setFilteredUseCases(
      tabs[activeIndex] === 'core-services'
        ? useCases.filter(uc => uc.requiredMessage)
        : useCases.filter(uc => !uc.requiredMessage),
    );
  }, [useCases, activeIndex]);
  const onActive = i => {
    setActiveIndex(i);
    history.push(`/permissions/${categoryId}/${tabs[i]}`);
  };
  const [useCaseModal, setUseCaseModal] = useState(null);
  return (
    <Tabs onActive={onActive} activeIndex={activeIndex} justify="start">
      {tabs.map(title => {
        const tabName = capitalize(title.split('-').join(' '));
        return (
          <CustomTab
            key={title}
            plain
            title={
              <Text weight={500} size="large">
                {tabName}
              </Text>
            }
          >
            <Box width="xlarge">
              <Box border={{side: 'top', color: 'light-2'}}>
                {tabs[activeIndex] === 'core-services' && (
                  <Box
                    background="primary"
                    pad={{vertical: 'large', horizontal: 'large'}}
                    gap="small"
                  >
                    <FormattedText
                      id="use-cases.required"
                      defaultMessage="This data use is required to operate core services."
                      color="light-1"
                    />
                    <Button
                      plain
                      label={
                        <FormattedText
                          id="use-cases.learn-more-btn"
                          defaultMessage="Learn more"
                          color="light-1"
                          weight={400}
                        />
                      }
                    />
                  </Box>
                )}
                <Box>
                  {filteredUseCases.length === 0 && (
                    <Box pad={{vertical: 'large', horizontal: 'large'}}>
                      <FormattedText
                        size="large"
                        id="use-cases-tabs.no-use-cases"
                        defaultMessage="There are no {tab} use cases in this category."
                        values={{tab: lowerCase(tabName)}}
                      />
                    </Box>
                  )}
                  {filteredUseCases.map((useCase, i) => (
                    <UseCase
                      highlighted={tabOrUseCaseId === useCase.publicId}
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
                      required={useCase.requiredMessage}
                      warning={useCase.warningMessage}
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
                        weight={500}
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
            </Box>
          </CustomTab>
        );
      })}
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
