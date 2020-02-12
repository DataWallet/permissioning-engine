import React from 'react';
import {Link} from 'react-router-dom';
import {Box, Text} from 'grommet';
import {shape, oneOf, string} from 'prop-types';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';

import {DOMAIN, NO_ACCOUNT_FRONT_END_URL} from '@datawallet/constants/urls';
import {PLAN_IDS} from '@datawallet/constants/ccpa';

import FormattedText from '../../../components/formatted-text';
import {HighlightedCodeSnippet} from '../../../components/code-snippet';
import ClipboardField from '../../../components/clipboard';

function integrationSnippet(companyId) {
  return hljs.highlight(
    'html',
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
  sub: '<unique_user_id_accross_your_org>',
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
dwSDK('launch', jwt, optionalIntent);`,
  ).value;
}

function CCPASnippet({company}) {
  const {id: companyId, planId} = company || {};
  const doNotSellFlowUrl = `${NO_ACCOUNT_FRONT_END_URL}/sale?cid=${companyId}`;
  const dsrFlowUrl = `${NO_ACCOUNT_FRONT_END_URL}?cid=${companyId}`;

  return (
    <Box pad={{horizontal: 'large', vertical: 'large'}} gap="large">
      <Box direction="row" justify="between">
        <Box gap="medium">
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

          {planId && planId !== PLAN_IDS.TIER_1 && (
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
  company: null,
};

CCPASnippet.propTypes = {
  company: shape({
    planId: oneOf([PLAN_IDS.TIER_1, PLAN_IDS.TIER_2]),
    id: string,
  }),
};

export default CCPASnippet;
