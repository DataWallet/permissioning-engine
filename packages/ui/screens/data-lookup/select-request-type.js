import React, {useState} from 'react';
import {Box, RadioButtonGroup} from 'grommet';
import {string, func, bool} from 'prop-types';
import {daysToFullfill} from '@datawallet/common/shared/ccpa-min-requirements';
import {ACTIONS} from '@datawallet/constants/cosmos';

import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';
import RadioButton from '../../components/radio-button';

const SelectRequestTypeScreen = ({
  onContinueClick,
  defaultRequestType,
  doNotSellDisabled,
  rectifyEnabled,
}) => {
  const [requestType, setRequestType] = useState(defaultRequestType);

  return (
    <Box
      width="606px"
      alignSelf="center"
      pad={{top: '96px', horizontal: 'large'}}
    >
      <RoundedBox
        withShadow={false}
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="select-request-type.title"
              margin={{bottom: 'small'}}
              size="2em"
              weight="bold"
            />

            <FormattedText
              id="select-request-type.subtitle"
              values={{days: String(daysToFullfill(requestType))}}
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() => (
          <Box
            pad="large"
            border={{side: 'top', color: 'light-2', size: '1px'}}
            gap="large"
            align="stretch"
          >
            <Box>
              <RadioButtonGroup
                name="requestType"
                options={[
                  {
                    id: 'radio.delete',
                    value: ACTIONS.DELETE,
                  },
                  {
                    id: 'radio.download',
                    value: ACTIONS.DOWNLOAD,
                  },
                  {
                    id: 'radio.lookup',
                    value: ACTIONS.LOOKUP,
                  },
                  rectifyEnabled && {
                    id: 'radio.rectify',
                    value: ACTIONS.RECTIFY,
                  },
                  !doNotSellDisabled && {
                    id: 'radio.do-not-sell',
                    value: ACTIONS.DO_NOT_SELL,
                  },
                ].filter(Boolean)}
                value={requestType}
                onChange={event => setRequestType(event.target.value)}
              >
                {(option, {checked}) => (
                  <Box
                    direction="row"
                    pad={{vertical: 'medium'}}
                    gap="medium"
                    align="center"
                  >
                    <RadioButton
                      color="primary"
                      checked={checked}
                      onSelect={() => setRequestType(option.value)}
                      size="21px"
                    />
                    <FormattedText id={option.id} />
                  </Box>
                )}
              </RadioButtonGroup>
            </Box>
            <Box align="center">
              <Button
                primary
                disabled={!requestType}
                onClick={() => onContinueClick(requestType)}
                pad={{horizontal: 'large'}}
                label={
                  <FormattedText id="select-request-type.btn" color="white" />
                }
              />
            </Box>
          </Box>
        )}
      />
    </Box>
  );
};

SelectRequestTypeScreen.propTypes = {
  onContinueClick: func.isRequired,
  defaultRequestType: string,
  doNotSellDisabled: bool,
  rectifyEnabled: bool,
};

SelectRequestTypeScreen.defaultProps = {
  defaultRequestType: null,
  doNotSellDisabled: false,
  rectifyEnabled: false,
};

export default SelectRequestTypeScreen;
