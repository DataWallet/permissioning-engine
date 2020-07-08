import React, {useMemo} from 'react';
import {Link} from 'react-router-dom';
import {Box, Text} from 'grommet';
import {shape, string, func} from 'prop-types';
import hljs from 'highlight.js/lib/core';
import xml from 'highlight.js/lib/languages/xml';
import javascript from 'highlight.js/lib/languages/javascript';
import 'highlight.js/styles/github.css';

import {
  DOMAIN,
  NO_ACCOUNT_FRONT_END_URL,
  FRONT_END_URL,
} from '@datawallet/constants/urls';
import {PLAN_IDS, getTierFromPlanId} from '@datawallet/constants/ccpa';

import isURL from 'validator/lib/isURL';
import FormattedText from '../../../components/formatted-text';
import {HighlightedCodeSnippet} from '../../../components/code-snippet';
import ClipboardField from '../../../components/clipboard';
import FormField from '../../../components/form-field';
import {COMPANY_SETTINGS_KEY_LABEL_MAP} from '../versions/constants';
import Button from '../../../components/button';

hljs.registerLanguage('xml', xml);
hljs.registerLanguage('javascript', javascript);

function integrationSnippet(companyId) {
  return hljs.highlight(
    'xml',
    `<script async src="https://cdn.${DOMAIN}.com/ccpa-sdk.min.js"></script>
<script>
  window._dwSDK = window._dwSDK || [];
  function dwSDK() {
    _dwSDK.push(arguments);
  }
  dwSDK('config', '${companyId}');
</script>`,
  ).value;
}

function noAccountSnippet() {
  return hljs.highlight(
    'javascript',
    `/* Show the DSR Interface to the user */

// This function is typically called inside an event handler
// of a button/link
dwSDK('launch');


// \`dwSDK\` can also be passed an extra argument
// \`optionalIntent\` used to open directly specific
// screens, its only possible values are
// either 'home' or 'do-not-sell' (default: 'home').
const optionalIntent = 'do-not-sell';
dwSDK('launch', optionalIntent);`,
  ).value;
}

function withAccountSnippet(companyId) {
  return hljs.highlight(
    'javascript',
    `/* Show the Datawallet Permission Interface to the user */


// Note: this step should always be done server-side
// to keep your keys private and secure.
import jwt from 'jsonwebtoken';

const jwtPayload = {
  sub: '<unique_user_id_accross_your_org>', // For technical reasons, this id MUST BE a UUID
  email: 'jsmith@email.com',
  iss: '${companyId}'
};
const jwt = jsonwebtoken.sign(
  jwtPayload,
  '<your_private_key>'
);

// ...

// Note: back on the front-end
// First, fetch the generated JWT via an xhr request
const jwt = await fetch('https://your-api/auth/get-jwt');

// This function is typically called inside an event handler
// of a button/link
dwSDK('launch', jwt);


// \`dwSDK\` can also be passed an extra argument
// \`optionalIntent\` used to open directly specific
// screens, its only possible values are
// either 'home' or 'do-not-sell' (default: 'home').
const optionalIntent = 'do-not-sell';
dwSDK('launch', jwt, optionalIntent);


// \`dwSDK\` can also be used to propagate and sync user choices
// by using the 'remoteChoice' functionality.
const publicId = ''; // public id of the use-case, which you can find in the admin dashboard.
const checked = true; // boolean value whether the use-case is toggled or not.
dwSDK('remoteChoice', jwt, [publicId], checked);
// You may pass more than one publicId if the user is toggling several use-cases,
// eg: granular cookie consent can be represented as many use-cases.
dwSDK('remoteChoice', jwt, [publicId1, publicId2, publicId3, ...], checked);
`,
  ).value;
}

const URLS = [
  {
    url: FRONT_END_URL,
    label: 'With account flow',
    id: 'with-account',
  },
  {
    url: NO_ACCOUNT_FRONT_END_URL,
    label: 'No account flow',
    id: 'no-account',
  },
];

function CCPASnippet({
  company,
  planId,
  customSubdomain,
  onCustomSubdomainChange,
  onCustomSubdomainSave,
  savingCustomSubdomain,
}) {
  const {id: companyId} = company || {};
  const frontEndUrls = useMemo(
    () =>
      !customSubdomain
        ? URLS
        : URLS.map(({url, ...rest}) => {
            const urlObject = new URL(url);
            return {
              url: `${urlObject.protocol}//${customSubdomain}.${urlObject.host}`,
              ...rest,
            };
          }),
    [customSubdomain],
  );

  const customSubdomainError = useMemo(() => {
    if (!customSubdomain) {
      return null;
    }

    if (customSubdomain.indexOf('.') !== -1) {
      return 'Custom subdomain cannot contain dots';
    }
    if (frontEndUrls.some(({url}) => !isURL(url))) {
      return 'Invalid URL';
    }

    return null;
  }, [customSubdomain, frontEndUrls]);

  const doNotSellFlowUrl = `${
    frontEndUrls.find(x => x.id === 'no-account').url
  }${customSubdomain ? '/sale' : `/sale?cid=${companyId}`}`;

  const dsrFlowUrl = `${frontEndUrls.find(x => x.id === 'no-account').url}${
    customSubdomain ? '' : `?cid=${companyId}`
  }`;

  return (
    <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
      <Box gap="medium">
        <FormattedText
          id="settings.developers.custom-subdomain"
          defaultMessage="To have more easily identifyable URLs for your user, you may set-up a custom subdomain."
        />
        <Box direction="row" gap="small" align="center">
          <Box flex="grow">
            <FormField
              placeholder={COMPANY_SETTINGS_KEY_LABEL_MAP.customSubomain}
              value={customSubdomain}
              name="customSubdomain"
              disabled={savingCustomSubdomain}
              onChange={evt => onCustomSubdomainChange(evt.target.value)}
              error={customSubdomainError}
            />
          </Box>
          <Box>
            <Button
              plain
              disabled={
                !customSubdomain ||
                savingCustomSubdomain ||
                customSubdomainError
              }
              label={<Text color="primary">Save</Text>}
              onClick={onCustomSubdomainSave}
            />
          </Box>
        </Box>
      </Box>
      <Box direction="row" justify="between">
        <Box gap="medium" width="100%">
          <Box>
            <FormattedText
              id="settings.developers.first-paragraph"
              defaultMessage={`
                    To start the process of being compliant you'll need to add two
                    links to your company's homepage.
                  `}
            />
          </Box>
          <Box gap="medium">
            <FormattedText
              id="settings.developers.dsr"
              defaultMessage="Data Subject Requests user interface"
            />
            <Box>
              <ClipboardField value={dsrFlowUrl} readOnly />
            </Box>
          </Box>

          <Box pad={{bottom: 'medium'}} gap="medium">
            <FormattedText
              id="settings.developers.do-not-sell"
              defaultMessage="Do Not Sell Requests user interface"
            />
            <Box>
              <ClipboardField value={doNotSellFlowUrl} readOnly />
            </Box>
          </Box>

          <Box
            pad={{top: 'large'}}
            border={{side: 'top', color: 'light-2'}}
            gap="medium"
          >
            <FormattedText
              id="settings.developers.setup-sdk-tier-1"
              defaultMessage={`
                  We also support a Datawallet SDK that can help you with
                  directing customers to your various flows. The SDK can be
                  initialized as follows on your website:
                `}
            />
            <Box>
              <HighlightedCodeSnippet
                code={integrationSnippet(companyId)}
                clipboard
              />
            </Box>
          </Box>

          <Box gap="medium">
            <FormattedText
              id="settings.developers.use-sdk-tier-2"
              defaultMessage="DSR User Interface snippet:"
            />
            <Box>
              <HighlightedCodeSnippet code={noAccountSnippet()} clipboard />
            </Box>
          </Box>

          {getTierFromPlanId(planId) !== PLAN_IDS.TIER_1 && (
            <Box gap="medium">
              <FormattedText
                id="settings.developers.use-sdk"
                defaultMessage="Datawallet Permission Interface snippet:"
              />
              <Box>
                <HighlightedCodeSnippet
                  code={withAccountSnippet(companyId)}
                  clipboard
                />
              </Box>
            </Box>
          )}

          <Box>
            <Text>
              <FormattedText
                id="settings.developers.integration-disclaimer"
                defaultMessage="Make sure to configure where these requests end up in your system"
              />{' '}
              <Link to="/integrations">
                <FormattedText
                  defaultMessage="here"
                  id="settings.developers.integration-link"
                  color="primary"
                />
              </Link>
              .
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

CCPASnippet.defaultProps = {
  planId: null,
  company: null,
  customSubdomain: '',
  onCustomSubdomainChange: () => {},
  onCustomSubdomainSave: () => {},
  savingCustomSubdomain: () => {},
};

CCPASnippet.propTypes = {
  planId: string,
  company: shape({
    id: string,
  }),
  customSubdomain: string,
  onCustomSubdomainChange: func,
  onCustomSubdomainSave: func,
  savingCustomSubdomain: func,
};

export default CCPASnippet;
