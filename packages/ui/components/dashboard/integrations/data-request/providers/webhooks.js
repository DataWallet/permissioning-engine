import React, {useMemo} from 'react';
import {Box, Markdown} from 'grommet';
import {string, func} from 'prop-types';

import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import 'highlight.js/styles/github.css';

import {HighlightedCodeSnippet} from '../../../../code-snippet';
import ClipboardField from '../../../../clipboard';
import FormField from '../../../../form-field';
import FormattedText from '../../../../formatted-text';

import {Section} from '../../common';
import {DataCategoryDescription} from './common';

const DownloadBaseId = `integrations.providers.webhooks.download`;
hljs.registerLanguage('javascript', javascript);

const useHighlighted = str =>
  useMemo(() => hljs.highlight('javascript', str).value, [str]);

export function DownloadRequests({
  generatedSuccessURL,
  userChosenURL,
  onChangeURL,
  payloadExample,
  inputError,
}) {
  const highlightedPayload = useHighlighted(payloadExample);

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
          <HighlightedCodeSnippet code={highlightedPayload} />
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
  const highlightedPayload = useHighlighted(payloadExample);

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
          <HighlightedCodeSnippet code={highlightedPayload} />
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
  const highlightedPayload = useHighlighted(payloadExample);

  return (
    <Box>
      <DataCategoryDescription id={LookupBaseId} />
      <Section>
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-board-description`}
          defaultMessage="Choose which URL you’d like us to `POST` Data Category Lookup Requests to."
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
          <HighlightedCodeSnippet code={highlightedPayload} />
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

const DoNotSellBaseId = `integrations.providers.webhooks.do-not-sell`;
export function DoNotSellRequests({
  generatedSuccessURL,
  userChosenURL,
  onChangeURL,
  payloadExample,
  inputError,
}) {
  const highlightedPayload = useHighlighted(payloadExample);

  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DoNotSellBaseId}.select-board-title`}
          defaultMessage="Setup __do not sell requests__ webhook"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-board-description`}
          defaultMessage="Choose which URL you’d like us to `POST` do not sell requests to."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            placeholder={
              userChosenURL ? 'Do not sell requests' : 'http://example.com'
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
          id={`${DoNotSellBaseId}.select-initial-column-title`}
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
          id={`${DoNotSellBaseId}.select-final-column-title`}
          defaultMessage="Copy the __acknowledged__ url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-final-column-description`}
          defaultMessage="`POST` this URL to indicate that you have honored the users do not sell request. Datawallet will automatically notify the user."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <ClipboardField
            value={`${generatedSuccessURL}/acknowledged`}
            readOnly
          />
        </Box>
      </Section>
    </Box>
  );
}

DoNotSellRequests.defaultProps = DownloadRequests.defaultProps;
DoNotSellRequests.propTypes = DownloadRequests.propTypes;

const RectifyBaseId = `integrations.providers.webhooks.rectify`;
export function RectifyRequests({
  generatedSuccessURL,
  userChosenURL,
  onChangeURL,
  payloadExample,
  inputError,
}) {
  const highlightedPayload = useHighlighted(payloadExample);

  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${RectifyBaseId}.select-board-title`}
          defaultMessage="Setup __rectification requests__ webhook"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${RectifyBaseId}.select-board-description`}
          defaultMessage="Choose which URL you’d like us to `POST` rectification requests to."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            placeholder={
              userChosenURL ? 'Rectification requests' : 'http://example.com'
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
          id={`${RectifyBaseId}.select-initial-column-title`}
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
          id={`${RectifyBaseId}.select-final-column-title`}
          defaultMessage="Copy the __acknowledged__ url to ping back"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${RectifyBaseId}.select-final-column-description`}
          defaultMessage="`POST` this URL to indicate that you have honored the users rectification request. Datawallet will automatically notify the user."
          as={Markdown}
        />
        <Box pad={{top: 'medium'}}>
          <ClipboardField
            value={`${generatedSuccessURL}/acknowledged`}
            readOnly
          />
        </Box>
      </Section>
    </Box>
  );
}

RectifyRequests.defaultProps = DownloadRequests.defaultProps;
RectifyRequests.propTypes = DownloadRequests.propTypes;
