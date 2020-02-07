import React from 'react';
import {Box, Markdown} from 'grommet';
import {func, arrayOf, shape, string, bool} from 'prop-types';
import AutoComplete from '../../../../select';
import FormattedText from '../../../../formatted-text';
import FormField from '../../../../form-field';
import {Section} from '../../common';
import {DataCategoryDescription} from './common';

const DownloadBaseId = `integrations.providers.salesforce.download`;
export function DownloadRequests({
  disabled,
  statuses,
  taskPrefix,
  initialStatus,
  finalStatus,
  onChange,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DownloadBaseId}.select-board-title`}
          defaultMessage="Send __download requests__ to board"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DownloadBaseId}.select-board-description`}
          defaultMessage="Choose how the generated tasks name will be prefixed so you can easily filter them in Salesforce."
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            disabled={disabled}
            value={taskPrefix}
            placeholder="Task name prefix"
            onChange={onChange('prefix')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DownloadBaseId}.select-initial-column-title`}
          defaultMessage="Choose a __start__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DownloadBaseId}.select-initial-column-description`}
          defaultMessage="Your download request tasks will be created with this status"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              initialStatus &&
              (statuses || []).find(x => x.value === initialStatus)
            }
            onChange={onChange('initial')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DownloadBaseId}.select-final-column-title`}
          defaultMessage="Choose a __data ready__ to download column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DownloadBaseId}.select-final-column-description`}
          defaultMessage="Give this status to the task when data is ready to download. Place their data file on the task as an attachment. Datawallet will automatically notify the user and provide them with a link to their data file."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={taskPrefix && !statuses}
            options={statuses || []}
            value={
              finalStatus && (statuses || []).find(x => x.value === finalStatus)
            }
            onChange={onChange('final')}
          />
        </Box>
      </Section>
    </Box>
  );
}

DownloadRequests.defaultProps = {
  statuses: null,
  taskPrefix: null,
  initialStatus: null,
  finalStatus: null,
};

DownloadRequests.propTypes = {
  statuses: arrayOf(shape({label: string, value: string})),
  taskPrefix: string,
  initialStatus: string,
  finalStatus: string,
  onChange: func.isRequired,
  disabled: bool.isRequired,
};

const DeletionBaseId = `integrations.providers.salesforce.deletion`;
export function DeletionRequests({
  disabled,
  statuses,
  taskPrefix,
  initialStatus,
  finalStatus,
  onChange,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DeletionBaseId}.select-board-title`}
          defaultMessage="Send __deletion requests__ to board"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DeletionBaseId}.select-board-description`}
          defaultMessage="Choose how the generated tasks name will be prefixed so you can easily filter them in Salesforce."
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            disabled={disabled}
            value={taskPrefix}
            placeholder="Task name prefix"
            onChange={onChange('prefix')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DeletionBaseId}.select-initial-column-title`}
          defaultMessage="Choose a __start__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DeletionBaseId}.select-initial-column-description`}
          defaultMessage="Your deletion request tasks will be created with this status"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              initialStatus &&
              (statuses || []).find(x => x.value === initialStatus)
            }
            onChange={onChange('initial')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DeletionBaseId}.select-final-column-title`}
          defaultMessage="Choose a __data deleted__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DeletionBaseId}.select-final-column-description`}
          defaultMessage="Give this status to the task when data has been deleted."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              finalStatus && (statuses || []).find(x => x.value === finalStatus)
            }
            onChange={onChange('final')}
          />
        </Box>
      </Section>
    </Box>
  );
}
DeletionRequests.defaultProps = DownloadRequests.defaultProps;
DeletionRequests.propTypes = DownloadRequests.propTypes;

const LookupBaseId = `integrations.providers.salesforce.lookup`;
export function LookupRequests({
  disabled,
  statuses,
  taskPrefix,
  initialStatus,
  successStatus,
  failureStatus,
  onChange,
}) {
  return (
    <Box>
      <DataCategoryDescription id={LookupBaseId} />
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-board-title`}
          defaultMessage="Send __data category lookup requests__ to board"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-board-description`}
          defaultMessage="Choose how the generated tasks name will be prefixed so you can easily filter them in Salesforce."
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            disabled={disabled}
            value={taskPrefix}
            placeholder="Task name prefix"
            onChange={onChange('prefix')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-initial-column-title`}
          defaultMessage="Choose a __start__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-initial-column-description`}
          defaultMessage="Your lookup request tasks will be created with this status"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              initialStatus &&
              (statuses || []).find(x => x.value === initialStatus)
            }
            onChange={onChange('initial')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-success-column-title`}
          defaultMessage="Choose a __data found__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-success-column-description`}
          defaultMessage="Drag tickets here to indicate to the user that their data has been found and uploaded"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              successStatus &&
              (statuses || []).find(x => x.value === successStatus)
            }
            onChange={onChange('success')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-failure-column-title`}
          defaultMessage="Choose a __data not found__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-failure-column-description`}
          defaultMessage="Drag tickets here to tell the user that you weren't able to find any information on them"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              failureStatus &&
              (statuses || []).find(x => x.value === failureStatus)
            }
            onChange={onChange('failure')}
          />
        </Box>
      </Section>
    </Box>
  );
}

LookupRequests.defaultProps = {
  statuses: null,
  taskPrefix: null,
  initialStatus: null,
  successStatus: null,
  failureStatus: null,
};

LookupRequests.propTypes = {
  statuses: arrayOf(shape({label: string, value: string})),
  taskPrefix: string,
  initialStatus: string,
  successStatus: string,
  failureStatus: string,
  onChange: func.isRequired,
  disabled: bool.isRequired,
};

const DoNotSellBaseId = `integrations.providers.salesforce.do-not-sell`;
export function DoNotSellRequests({
  disabled,
  statuses,
  taskPrefix,
  initialStatus,
  finalStatus,
  onChange,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DoNotSellBaseId}.select-board-title`}
          defaultMessage="Send __do not sell requests__ to board"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-board-description`}
          defaultMessage="Choose how the generated tasks name will be prefixed so you can easily filter them in Salesforce."
        />
        <Box pad={{top: 'medium'}}>
          <FormField
            disabled={disabled}
            value={taskPrefix}
            placeholder="Task name prefix"
            onChange={onChange('prefix')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DoNotSellBaseId}.select-initial-column-title`}
          defaultMessage="Choose a __start__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-initial-column-description`}
          defaultMessage="Your do not sell request tasks will be created with this status"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              initialStatus &&
              (statuses || []).find(x => x.value === initialStatus)
            }
            onChange={onChange('initial')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DoNotSellBaseId}.select-final-column-title`}
          defaultMessage="Choose a __acknowledged__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-final-column-description`}
          defaultMessage="Give this status to the task when you have honored the user'd do not sell request."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled}
            isLoading={!statuses}
            options={statuses || []}
            value={
              finalStatus && (statuses || []).find(x => x.value === finalStatus)
            }
            onChange={onChange('final')}
          />
        </Box>
      </Section>
    </Box>
  );
}
DoNotSellRequests.defaultProps = DownloadRequests.defaultProps;
DoNotSellRequests.propTypes = DownloadRequests.propTypes;
