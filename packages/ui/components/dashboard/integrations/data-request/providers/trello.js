import React from 'react';
import styled from 'styled-components';
import {Box, Markdown} from 'grommet';
import {func, arrayOf, shape, string, bool} from 'prop-types';
import AutoComplete from '../../../../select';
import FormattedText from '../../../../formatted-text';

const Section = styled(Box).attrs(() => ({
  pad: 'large',
  border: {side: 'bottom', color: 'light-3'},
  overflow: 'visible',
}))`
  > :first-child strong {
    text-decoration: underline;
    font-weight: 500;
  }
  &:last-child {
    border: none;
  }
`;

const DownloadBaseId = `integrations.providers.trello.download`;
export function DownloadRequests({
  disabled,
  boards,
  lists,
  selectedBoard,
  selectedInitialList,
  selectedFinalList,
  selectedErrorList,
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
          defaultMessage="Choose which Trello board you’d like to send Download Requests to."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isDisabled={disabled}
            isMulti={false}
            isLoading={!boards}
            options={boards || []}
            onChange={onChange('board')}
            value={
              selectedBoard &&
              (boards || []).find(x => x.value === selectedBoard)
            }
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
          defaultMessage="Your download request tickets will be sent directly to this column. (ie backlog)."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedInitialList &&
              (lists || []).find(x => x.value === selectedInitialList)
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
          defaultMessage="Use this column to place tickets when data is ready to download. Place their data file on the ticket as an attachment. Datawallet will automatically notify the user and provide them with a link to their data file."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedFinalList &&
              (lists || []).find(x => x.value === selectedFinalList)
            }
            onChange={onChange('final')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DownloadBaseId}.select-failure-column-title`}
          defaultMessage="Choose a __woopsie doopsie__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DownloadBaseId}.select-failure-column-description`}
          defaultMessage="If you're unable to fulfill the download request for any reason, drag'n drop the card here"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedErrorList &&
              (lists || []).find(x => x.value === selectedErrorList)
            }
            onChange={onChange('error')}
          />
        </Box>
      </Section>
    </Box>
  );
}

DownloadRequests.defaultProps = {
  boards: null,
  lists: null,
  selectedBoard: null,
  selectedInitialList: null,
  selectedFinalList: null,
  selectedErrorList: null,
};

DownloadRequests.propTypes = {
  boards: arrayOf(shape({label: string, value: string})),
  lists: arrayOf(shape({label: string, value: string})),
  selectedBoard: string,
  selectedInitialList: string,
  selectedFinalList: string,
  selectedErrorList: string,
  onChange: func.isRequired,
  disabled: bool.isRequired,
};

const DeletionBaseId = `integrations.providers.trello.deletion`;
export function DeletionRequests({
  disabled,
  boards,
  lists,
  selectedBoard,
  selectedInitialList,
  selectedFinalList,
  selectedErrorList,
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
          defaultMessage="Choose which Trello board you’d like to send Deletion Requests to."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isDisabled={disabled}
            isMulti={false}
            isLoading={!boards}
            options={boards || []}
            onChange={onChange('board')}
            value={
              selectedBoard &&
              (boards || []).find(x => x.value === selectedBoard)
            }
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
          defaultMessage="Your deletion request tickets will be sent directly to this column. (ie backlog)."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedInitialList &&
              (lists || []).find(x => x.value === selectedInitialList)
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
          defaultMessage="Use this column to place tickets when data has been deleted."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedFinalList &&
              (lists || []).find(x => x.value === selectedFinalList)
            }
            onChange={onChange('final')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${DeletionBaseId}.select-failure-column-title`}
          defaultMessage="Choose a __woopsie doopsie__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DeletionBaseId}.select-failure-column-description`}
          defaultMessage="If you're unable to fulfill the data deletion request for any reason, drag'n drop the card here"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedErrorList &&
              (lists || []).find(x => x.value === selectedErrorList)
            }
            onChange={onChange('error')}
          />
        </Box>
      </Section>
    </Box>
  );
}
DeletionRequests.defaultProps = DownloadRequests.defaultProps;
DeletionRequests.propTypes = DownloadRequests.propTypes;

const LookupBaseId = `integrations.providers.trello.lookup`;
export function LookupRequests({
  disabled,
  boards,
  lists,
  selectedBoard,
  selectedInitialList,
  selectedSuccessList,
  selectedFailureList,
  selectedErrorList,
  onChange,
}) {
  return (
    <Box>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-board-title`}
          defaultMessage="Send __lookup requests__ to board"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-board-description`}
          defaultMessage="Choose which Trello board you’d like to send Lookup Requests to."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isDisabled={disabled}
            isMulti={false}
            isLoading={!boards}
            options={boards || []}
            onChange={onChange('board')}
            value={
              selectedBoard &&
              (boards || []).find(x => x.value === selectedBoard)
            }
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
          defaultMessage="Your lookup request tickets will be sent directly to this column. (ie backlog)."
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedInitialList &&
              (lists || []).find(x => x.value === selectedInitialList)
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
          defaultMessage="TODO: __data found__ title"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-success-column-description`}
          defaultMessage="TODO: data found desc"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedSuccessList &&
              (lists || []).find(x => x.value === selectedSuccessList)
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
          defaultMessage="TODO: __data not found__ title"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-failure-column-description`}
          defaultMessage="TODO: data not found desc"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedFailureList &&
              (lists || []).find(x => x.value === selectedFailureList)
            }
            onChange={onChange('failure')}
          />
        </Box>
      </Section>
      <Section>
        <FormattedText
          size="medium"
          weight={500}
          id={`${LookupBaseId}.select-failure-column-title`}
          defaultMessage="Choose a __woopsie doopsie__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${LookupBaseId}.select-failure-column-description`}
          defaultMessage="If you're unable to fulfill the lookup request for any reason, drag'n drop the card here"
        />
        <Box pad={{top: 'medium'}}>
          <AutoComplete
            isMulti={false}
            isDisabled={disabled || !selectedBoard}
            isLoading={selectedBoard && !lists}
            options={lists || []}
            value={
              selectedErrorList &&
              (lists || []).find(x => x.value === selectedErrorList)
            }
            onChange={onChange('error')}
          />
        </Box>
      </Section>
    </Box>
  );
}

LookupRequests.defaultProps = {
  boards: null,
  lists: null,
  selectedBoard: null,
  selectedInitialList: null,
  selectedSuccessList: null,
  selectedFailureList: null,
  selectedErrorList: null,
};

LookupRequests.propTypes = {
  boards: arrayOf(shape({label: string, value: string})),
  lists: arrayOf(shape({label: string, value: string})),
  selectedBoard: string,
  selectedInitialList: string,
  selectedSuccessList: string,
  selectedFailureList: string,
  selectedErrorList: string,
  onChange: func.isRequired,
  disabled: bool.isRequired,
};
