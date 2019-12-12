import React from 'react';
import styled from 'styled-components';
import {Box, Markdown} from 'grommet';
import {string, func} from 'prop-types';
import CodeSnippet from '../../../../code-snippet';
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

const DownloadBaseId = `integrations.providers.webhooks.download`;

export function DownloadRequests({
  generatedSuccessURL,
  userChosenURL,
  onChangeURL,
  payloadExample,
  inputError,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DownloadBaseId}.select-board-title`}
          defaultMessage="Setup __download requests__ webhook"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DownloadBaseId}.select-board-description`}
          defaultMessage="Choose which URL you’d like us to `POST` Download Requests to."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            placeholder={
              userChosenURL ? 'Download requests' : 'http://example.com'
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
          id={`${DownloadBaseId}.select-initial-column-title`}
          defaultMessage="This is the payload that will be sent to your chosen URL"
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <CodeSnippet code={payloadExample} />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DownloadBaseId}.select-final-column-title`}
          defaultMessage="Copy the __data ready__ url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DownloadBaseId}.select-final-column-description`}
          defaultMessage="`POST` this URL to indicate that the data is ready for the user to download. Datawallet will automatically notify the user and provide them with a link to their data file. Make sure to include the `passthrough` object that was sent originally otherwise the request will be rejected."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <ClipboardField
            value={`${generatedSuccessURL}/download-ready`}
            readOnly
          />
        </Box>
      </Section>
    </Box>
  );
}

DownloadRequests.defaultProps = {
  inputError: null,
};

DownloadRequests.propTypes = {
  generatedSuccessURL: string.isRequired,
  userChosenURL: string.isRequired,
  onChangeURL: func.isRequired,
  payloadExample: string.isRequired,
  inputError: string,
};

const DeletionBaseId = `integrations.providers.webhooks.deletion`;
export function DeletionRequests({
  generatedSuccessURL,
  userChosenURL,
  onChangeURL,
  payloadExample,
  inputError,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DeletionBaseId}.select-board-title`}
          defaultMessage="Setup __deletion requests__ webhook"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DeletionBaseId}.select-board-description`}
          defaultMessage="Choose which URL you’d like us to `POST` Deletion Requests to."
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
          id={`${DeletionBaseId}.select-initial-column-title`}
          defaultMessage="This is the payload that will be sent to your chosen URL"
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <CodeSnippet code={payloadExample} />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DeletionBaseId}.select-final-column-title`}
          defaultMessage="Copy the __data deleted__ url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DeletionBaseId}.select-final-column-description`}
          defaultMessage="`POST` this URL to indicate that the data has been deleted. Datawallet will automatically notify the user."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <ClipboardField value={`${generatedSuccessURL}/deleted`} readOnly />
        </Box>
      </Section>
    </Box>
  );
}

DeletionRequests.defaultProps = DownloadRequests.defaultProps;
DeletionRequests.propTypes = DownloadRequests.propTypes;

const LookupBaseId = `integrations.providers.webhooks.lookup`;
export function LookupRequests({
  companyName,
  generatedSuccessURL,
  generatedFailureURL,
  userChosenURL,
  onChangeURL,
  payloadExample,
  inputError,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-board-title`}
          defaultMessage="Setup __lookup requests__ webhook"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-board-description`}
          defaultMessage="Choose which URL you’d like us to `POST` Lookup Requests to."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            placeholder={
              userChosenURL ? 'Lookup requests' : 'http://example.com'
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
          id={`${LookupBaseId}.select-initial-column-title`}
          defaultMessage="This is the payload that will be sent to your chosen URL"
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <CodeSnippet code={payloadExample} />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-success-column-title`}
          defaultMessage="Copy the url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-success-column-description`}
          defaultMessage={`\`POST\` this URL to indicate that the data has __been found__. Datawallet will automatically notify the user and create them a ${companyName} Datawallet.`}
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <ClipboardField
            value={`${generatedSuccessURL}/lookup-ready`}
            readOnly
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-failure-column-title`}
          defaultMessage="Copy the __data not found__ url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-failure-column-description`}
          defaultMessage={`\`POST\` this URL with an \`error\` property to indicate that the data has __not been found__. Datawallet will automatically notify the user.`}
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <ClipboardField
            value={`${generatedFailureURL}/lookup-ready`}
            readOnly
          />
        </Box>
      </Section>
    </Box>
  );
}

LookupRequests.defaultProps = DownloadRequests.defaultProps;
LookupRequests.propTypes = {
  ...DownloadRequests,
  generatedFailureURL: string.isRequired,
  companyName: string.isRequired,
};

export function Permissions({
  userChosenURL,
  onChangeURL,
  inputError,
  payloadExample,
  responseURL,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DeletionBaseId}.select-board-title`}
          defaultMessage="Setup __permission changes__ webhook"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DeletionBaseId}.select-board-description`}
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
          id={`${LookupBaseId}.select-initial-column-title`}
          defaultMessage="This is the payload that will be sent to your chosen URL"
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <CodeSnippet code={payloadExample} />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-success-column-title`}
          defaultMessage="Copy the url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-success-column-description`}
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
