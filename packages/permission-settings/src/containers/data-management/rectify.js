import React, {useEffect, useState, useCallback, useContext} from 'react';
import {Box, ThemeContext} from 'grommet';
import {Edit} from 'grommet-icons';
import {withRouter} from 'react-router-dom';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Back from '@datawallet/ui/components/back';
import RectifyForm from '@datawallet/ui/components/data-lookup/rectify-form';
import Content from '@datawallet/ui/components/permissioning-app/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import {requestTypeToText} from '@datawallet/ui/screens/data-management/request-data';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';
import Notification from '../../state/notifications';
import Requests from '../../state/requests';

function RequestDataContainer() {
  const {
    fetching,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();
  const {createRequest} = Requests.useContainer();
  const {publicData} = Company.useContainer();
  const {global: globalTheme} = useContext(ThemeContext);
  const {notify} = Notification.useContainer();
  const [rectificationText, setRectificationText] = useState('');

  useEffect(() => {
    fetchDataPointGroups();
  }, [fetchDataPointGroups]);

  const onRectify = useCallback(
    () =>
      createRequest({
        action: ACTIONS.RECTIFY,
        rectify: rectificationText,
      }),
    [createRequest, rectificationText],
  );

  return (
    <>
      <Back url="/data" />
      <Content>
        <RoundedBox
          containerBoxStyle={{width: 'xlarge'}}
          render={() => (
            <Box>
              <Box
                gap="small"
                pad={{horizontal: 'large', vertical: 'large'}}
                align="center"
              >
                <Box width="45px" height="45px" color="primary">
                  <Edit color={globalTheme.colors.primary} />
                </Box>
                <FormattedText
                  id="explore.title"
                  defaultMessage={requestTypeToText(ACTIONS.RECTIFY).title}
                  size="xxlarge"
                  weight={500}
                />
                <FormattedText
                  id="explore.subtitle"
                  defaultMessage="Control how your data is used by {companyName}"
                  size="large"
                  values={{companyName: publicData && publicData.name}}
                  color="dark-2"
                  textAlign="center"
                />
              </Box>
              <Box>
                <RectifyForm
                  rectify={rectificationText}
                  setRectify={setRectificationText}
                  omitHeader
                />
              </Box>
              <Box
                align="end"
                pad={{vertical: 'large', horizontal: 'large'}}
                border={{side: 'top', color: 'light-6'}}
              >
                <Box width="136px">
                  <Button
                    onClick={() =>
                      onRectify().then(() => {
                        setRectificationText('');
                        notify({
                          message: 'Rectification request submitted!',
                          type: 'SUCCESS',
                        });
                      })
                    }
                    disabled={!rectificationText || fetching}
                    background="primary"
                    label={
                      <FormattedText
                        id="download.continue-btn"
                        defaultMessage="Continue"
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
    </>
  );
}

export default withRouter(RequestDataContainer);
