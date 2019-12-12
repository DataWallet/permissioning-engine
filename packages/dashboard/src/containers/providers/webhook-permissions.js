import React, {useState, useEffect} from 'react';
import {Route} from 'react-router';
import {withRouter} from 'react-router-dom';
import {isURL} from 'validator';
import * as R from 'ramda';
import styled from 'styled-components';
import {isLive} from '@datawallet/constants/environment';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {Permissions} from '@datawallet/ui/components/dashboard/integrations/data-request/providers/webhooks';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormattedText from '@datawallet/ui/components/formatted-text';
import Button from '@datawallet/ui/components/button';
import {Box, Image} from 'grommet';
import User from '../../state/user';
import Company from '../../state/company';
import Notification from '../../state/notifications';
import Webhooks from '../../state/providers/webhooks';
import {USER_PERMISSIONS_INTEGRATIONS} from '../../utils/integrations';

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

function WebhooksProvider() {
  const requestType = 'permissions';
  const {user} = User.useContainer();
  const {company} = Company.useContainer();
  const {
    saving,
    apiSettings,
    saveChanges,
    fetchApiSettings,
  } = Webhooks.useContainer();
  const {notify} = Notification.useContainer();
  const [url, setUrl] = useState('');
  const [inputError, setInputError] = useState(null);

  const {highlighted, srcSet} = USER_PERMISSIONS_INTEGRATIONS.webhooks;

  const canSave =
    !saving &&
    url &&
    url !== R.path([requestType, 'url'], apiSettings) &&
    !inputError;

  useEffect(() => {
    fetchApiSettings();
  }, [fetchApiSettings]);

  useEffect(() => {
    setUrl(R.defaultTo('', R.path([requestType, 'url'], apiSettings)));
  }, [apiSettings, requestType]);

  useEffect(() => {
    const valid = !url || isURL(url, isLive ? null : {require_tld: false});
    setInputError(valid ? null : 'Not a valid URL');
  }, [url]);

  if (!user) {
    return null;
  }

  const PAYLOAD_EXAMPLE = `\`\`\`json
{
  "optIn": <Boolean>,
  "useCaseId": <Boolean>,
  "correlationId": <uuid>,
  "userId": <uuid>,
  "companyId": <uuid>,
  "passthrough": <string>
}\`\`\``;

  const onSave = canSave
    ? () =>
        saveChanges({requestType, url}).then(() =>
          notify({
            message: 'Webhook configuration updated successfully!',
            type: 'SUCCESS',
          }),
        )
    : null;

  return (
    <Route
      path="/integrations/permissions/webhooks"
      render={() => {
        return (
          <RoundedBox
            contentBoxStyle={{width: 'xlarge'}}
            headerPadding={{vertical: '0px', horizontal: '0px'}}
            headerRender={() => (
              <Box
                direction="row"
                align="center"
                justify="between"
                width="600px"
                pad={{horizontal: 'large', bottom: 'large', top: 'medium'}}
                style={{position: 'relative'}}
              >
                {highlighted && <BgBox background="primary" fill />}
                <Image
                  srcSet={srcSet
                    .map((srcUrl, index) => `${srcUrl} ${index + 1}x`)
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
              <Box>
                <Permissions
                  companyName={company.name}
                  userChosenURL={url}
                  inputError={inputError}
                  onChangeURL={setUrl}
                  payloadExample={PAYLOAD_EXAMPLE}
                  responseURL={`${ADMIN_SERVICE_URL}/webhooks/custom/${company.id}`}
                />
              </Box>
            )}
          />
        );
      }}
    />
  );
}

export default withRouter(WebhooksProvider);
