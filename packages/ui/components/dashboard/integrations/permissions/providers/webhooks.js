import React, {useMemo} from 'react';
import styled from 'styled-components';
import {Box, Markdown} from 'grommet';
import {string, func} from 'prop-types';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import 'highlight.js/styles/github.css';
import {HighlightedCodeSnippet} from '../../../../code-snippet';
import ClipboardField from '../../../../clipboard';
import FormField from '../../../../form-field';
import FormattedText from '../../../../formatted-text';

const Section = styled(Box).attrs(() => ({
  pad: 'large',
  border: {side: 'bottom', color: 'light-3'},
  overflow: 'visible',
}))`
  > :first-child {
    font-weight: 500;
    strong {
      text-decoration: underline;
    }
  }
  &:last-child {
    border: none;
  }
`;

hljs.registerLanguage('javascript', javascript);

const useHighlighted = str =>
  useMemo(() => hljs.highlight('javascript', str).value, [str]);

const PermissionsBaseId = 'integrations.providers.webhooks.permissions';
export default function Permissions({
  userChosenURL,
  onChangeURL,
  inputError,
  payloadExample,
  responseURL,
}) {
  const highlightedPayload = useHighlighted(payloadExample);

  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${PermissionsBaseId}.select-board-title`}
          defaultMessage="Setup __permission changes__ webhook"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${PermissionsBaseId}.select-board-description`}
          defaultMessage="Choose which URL you’d like us to `POST` permission changes to."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            placeholder={
              userChosenURL ? 'Deletion requests' : 'http://example.com'
            }
            value={userChosenURL}
            onChange={event => onChangeURL(event.target.value)}
            error={inputError}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${PermissionsBaseId}.select-initial-column-title`}
          defaultMessage="This is the payload that will be sent to your chosen URL"
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <HighlightedCodeSnippet code={highlightedPayload} />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${PermissionsBaseId}.select-success-column-title`}
          defaultMessage="Copy the url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${PermissionsBaseId}.select-success-column-description`}
          defaultMessage={`\`POST\` this URL to indicate that the users permission change has been enforced.`}
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <ClipboardField value={`${responseURL}/changed`} readOnly />
        </Box>
      </Section>
    </Box>
  );
}

Permissions.defaultProps = {
  inputError: null,
};

Permissions.propTypes = {
  userChosenURL: string.isRequired,
  payloadExample: string.isRequired,
  onChangeURL: func.isRequired,
  inputError: string,
  responseURL: string.isRequired,
};
