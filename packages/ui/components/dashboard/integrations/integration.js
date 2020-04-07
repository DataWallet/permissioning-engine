import React, {useState} from 'react';
import {withRouter} from 'react-router';
import {Link} from 'react-router-dom';
import {Box, Image, Tabs, Tab, Text} from 'grommet';
import styled from 'styled-components';
import {func, object, arrayOf, string} from 'prop-types';
import clamp from 'lodash/clamp';
import capitalize from 'lodash/capitalize';
import {ACTION_NOUNS} from '@datawallet/constants/cosmos';
import RoundedBox from '../../rounded-box';
import Row from './row';
import Button from '../../button';
import FormattedText from '../../formatted-text';
import ConfirmModal from '../../../modals/confirm';

const CustomTab = styled(Tab).attrs(({active}) => ({
  color: active ? 'primary' : 'dark-2',
}))`
  width: max-content;
  text-align: center;
  &::after {
    content: '';
    height: 2px;
    background: ${props => props.theme.global.colors.primary};
    display: block;
    margin-top: 12px;
    will-change: transform;
    transform: scaleX(${props => (props.active ? '1' : '0')});
    transition: transform 0.15s ease-in-out 0s;
  }

  &:hover {
    color: ${props => props.theme.global.colors.primary};
  }
`;

const BgBox = styled(Box)`
  position: absolute;
  opacity: 0.1;
  z-index: 0;
  pointer-events: none;
  width: 100%;
  height: 100%;
  top: 0;
  right: 0;
`;

const StyledBox = styled(Box)`
  [role='tablist'] > :first-child {
    flex-wrap: nowrap;
    justify-content: space-between;
    padding: 0 36px;
  }
`;

const Overlay = styled(Box)`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 999;
  & + div {
    pointer-events: none;
  }
`;

// prettier-ignore
// eslint-disable-next-line react/prop-types
function Body({children, tabs = [], history, match, apiSettings, apiName, displayName, onRemoveIntegration, integrationType}) {
  const locationIndex = tabs.findIndex(
    // eslint-disable-next-line react/prop-types
    ([action]) => action === match.params.requestType,
  );
  const [activeIndex, setActiveIndex] = useState(
    clamp(locationIndex, 0, tabs.length - 1),
  );

  function onActive(i) {
    setActiveIndex(i);
    // eslint-disable-next-line react/prop-types
    history.push(`/settings/integrations/${integrationType}/${apiName}/${tabs[i][0]}`);
  }

  return (
    <Box border={{side: 'top', color: 'light-3'}}>
      <StyledBox>
        <Tabs justify="start" activeIndex={activeIndex} onActive={onActive}>
          {tabs.map(([action, title]) => {
            action = action === 'sync' ? 'permissions': action // eslint-disable-line no-param-reassign

            const [isAlreadyActive] = Object.keys(apiSettings)
              .filter(
                providerName =>
                  providerName !== 'default' && providerName !== apiName,
              )
              .filter(providerName => Boolean(apiSettings[providerName][action]));

            const activeIntegration =
              apiSettings[apiName] && apiSettings[apiName][action];

              return (
              <CustomTab
                key={action}
                plain
                title={<Box pad={{top: 'medium'}}>{title}</Box>}
                total={tabs.length}
              >
                <Box
                  border={{side: 'top', color: 'light-3'}}
                  style={{position: 'relative'}}
                >
                  {activeIntegration && (
                    <Box style={{position: 'relative'}}>
                      <BgBox background="primary" fill />
                      <Box
                        pad="medium"
                        justify="between"
                        align="center"
                        direction="row"
                      >
                        <FormattedText
                          id="integrations-connected-on"
                          defaultMessage="Connected {date}"
                          color="dark-2"
                          size="medium"
                          values={{
                            date: new Date(
                              activeIntegration.createdAt,
                            ).toLocaleString(),
                          }}
                        />
                        <Box>
                          <Button
                            onClick={() =>
                              onRemoveIntegration({provider: apiName, action})
                            }
                            outline
                            label={
                              <FormattedText
                                id="integrations-remove"
                                defaultMessage="Remove integration"
                                color="dark-2"
                              />
                            }
                          />
                        </Box>
                      </Box>
                    </Box>
                  )}
                  {isAlreadyActive && (
                    <Overlay
                      align="center"
                      round={{corner: 'bottom', size: '22px'}}
                      pad={{vertical: 'xlarge', horizontal: '140px'}}
                      gap="large"
                    >
                      <Text textAlign="center" style={{display: 'inline'}}>
                        <FormattedText
                          id="integrations-used-by-who"
                          defaultMessage="This event is already in use by "
                          color="light-1"
                          size="xxlarge"
                        />
                        <Link to={`/settings/integrations/${integrationType}/${isAlreadyActive}/${action}`}>
                          <Text
                            color="primary"
                            size="xxlarge"
                            style={{textDecoration: 'underline'}}
                          >
                            {capitalize(isAlreadyActive)}
                          </Text>
                        </Link>
                      </Text>
                      <FormattedText
                        id="integrations-used-by-help"
                        defaultMessage="To use the event for {displayName}, please first remove it from the conflicting integration."
                        values={{displayName}}
                        textAlign="center"
                        color="light-1"
                        size="medium"
                      />
                    </Overlay>
                  )}
                  {children}
                </Box>
              </CustomTab>
            );
          })}
        </Tabs>
      </StyledBox>

    </Box>
  );
}
const RoutedBody = withRouter(Body);

export default function IntegrationSettings({
  onSave,
  srcSet,
  apiName,
  name,
  highlighted,
  children,
  apiSettings,
  tabs,
  onRemoveIntegration,
  integrationType,
}) {
  const [modalShownFor, setShowModalFor] = useState(null);
  const [removing, setRemoving] = useState(false);
  function onClickRemove({provider, action}) {
    setShowModalFor({provider, action});
  }

  return (
    <>
      <RoundedBox
        containerBoxStyle={{width: '100%'}}
        headerPadding={{vertical: '0px', horizontal: '0px'}}
        headerRender={() => (
          <Box
            direction="row"
            align="center"
            justify="between"
            pad={{horizontal: 'large', bottom: 'large', top: 'medium'}}
            style={{position: 'relative'}}
          >
            {highlighted && (
              <BgBox
                background="primary"
                fill
                round={{corner: 'top', size: '22px'}}
              />
            )}
            <Image
              srcSet={srcSet
                .map((url, index) => `${url} ${index + 1}x`)
                .join(', ')}
              height={80}
              width={180}
            />
            <Button
              size="large"
              primary
              onClick={onSave}
              disabled={!onSave}
              label={
                <Box pad={{horizontal: 'medium'}}>
                  <FormattedText
                    id="integrations.data-request.save"
                    defaultMessage="Save"
                    color="white"
                  />
                </Box>
              }
            />
          </Box>
        )}
        render={() => (
          <RoutedBody
            tabs={tabs}
            displayName={name}
            apiName={apiName}
            apiSettings={apiSettings}
            onRemoveIntegration={onClickRemove}
            integrationType={integrationType}
          >
            {children}
          </RoutedBody>
        )}
      />
      {modalShownFor && (
        <ConfirmModal
          alert
          disabled={removing}
          onDismiss={() => setShowModalFor(null)}
          onConfirm={async () => {
            setRemoving(true);
            await onRemoveIntegration(modalShownFor);
            setShowModalFor(null);
            setRemoving(false);
          }}
          renderHeader={() => (
            <Box pad={{bottom: 'medium'}}>
              <FormattedText
                id="remove-integration-modal-header"
                defaultMessage="Remove {name} for {type} requests"
                values={{
                  name: modalShownFor.provider,
                  type: ACTION_NOUNS[modalShownFor.action],
                }}
                size="xlarge"
              />
            </Box>
          )}
          renderBody={() => (
            <FormattedText
              id="remove-integration-modal-body"
              defaultMessage="You are about to remove the {name} integration for {type}, continue?"
              values={{
                name: modalShownFor.provider,
                type: ACTION_NOUNS[modalShownFor.action],
              }}
            />
          )}
          confirmText="Remove"
          cancelText="Keep"
        />
      )}
    </>
  );
}

IntegrationSettings.defaultProps = {
  apiSettings: {},
  tabs: [],
};

IntegrationSettings.propTypes = {
  ...Row.propTypes,
  onSave: func.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  apiSettings: object,
  tabs: arrayOf(arrayOf(string)),
};
