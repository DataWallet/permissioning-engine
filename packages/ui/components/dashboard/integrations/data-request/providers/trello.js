import React from 'react';
import {Box, Markdown} from 'grommet';
import {func, arrayOf, shape, string, bool} from 'prop-types';
import AutoComplete from '../../../../select';
import FormattedText from '../../../../formatted-text';
import {DataCategoryDescription} from './common';
import {Section} from '../../common';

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
          defaultMessage="Choose a __rejected__ column"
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
          defaultMessage="Choose a __rejected__ column"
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
      <DataCategoryDescription id={LookupBaseId} />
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
          defaultMessage="Choose which Trello board you’d like to send Data Category Lookup Requests to."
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
          defaultMessage="Your data category lookup request tickets will be sent directly to this column. (ie backlog)."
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
          defaultMessage="Choose a __rejected__ column"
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

const DoNotSellBaseId = `integrations.providers.trello.do-not-sell`;
export function DoNotSellRequests({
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
          id={`${DoNotSellBaseId}.select-board-title`}
          defaultMessage="Send __do not sell__ requests to board"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-board-description`}
          defaultMessage="Choose which Trello board you’d like to send Do Not Sell Requests to."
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
          id={`${DoNotSellBaseId}.select-initial-column-title`}
          defaultMessage="Choose a __start__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-initial-column-description`}
          defaultMessage="Your do not sell request tickets will be sent directly to this column. (ie backlog)."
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
          id={`${DoNotSellBaseId}.select-final-column-title`}
          defaultMessage="Choose a __completed__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-final-column-description`}
          defaultMessage="Use this column to place tickets when you have acknowledged the user's do not sell request. Datawallet will automatically notify the user"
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
          id={`${DoNotSellBaseId}.select-failure-column-title`}
          defaultMessage="Choose a __rejected__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${DoNotSellBaseId}.select-failure-column-description`}
          defaultMessage="If you're unable to fulfill the do not sell request for any reason, drag'n drop the card here"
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

DoNotSellRequests.defaultProps = {
  boards: null,
  lists: null,
  selectedBoard: null,
  selectedInitialList: null,
  selectedFinalList: null,
  selectedErrorList: null,
};

DoNotSellRequests.propTypes = {
  boards: arrayOf(shape({label: string, value: string})),
  lists: arrayOf(shape({label: string, value: string})),
  selectedBoard: string,
  selectedInitialList: string,
  selectedFinalList: string,
  selectedErrorList: string,
  onChange: func.isRequired,
  disabled: bool.isRequired,
};

const RectifyBaseId = `integrations.providers.trello.rectify`;
export function RectifyRequests({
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
          id={`${RectifyBaseId}.select-board-title`}
          defaultMessage="Send __rectification__ requests to board"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${RectifyBaseId}.select-board-description`}
          defaultMessage="Choose which Trello board you’d like to send Rectification Requests to."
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
          id={`${RectifyBaseId}.select-initial-column-title`}
          defaultMessage="Choose a __start__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${RectifyBaseId}.select-initial-column-description`}
          defaultMessage="Your rectification request tickets will be sent directly to this column. (ie backlog)."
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
          id={`${RectifyBaseId}.select-final-column-title`}
          defaultMessage="Choose a __completed__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${RectifyBaseId}.select-final-column-description`}
          defaultMessage="Use this column to place tickets when you have acknowledged the user's rectification request. Datawallet will automatically notify the user"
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
          id={`${RectifyBaseId}.select-failure-column-title`}
          defaultMessage="Choose a __rejected__ column"
          as={Markdown}
        />
        <FormattedText
          size="medium"
          color="dark-2"
          id={`${RectifyBaseId}.select-failure-column-description`}
          defaultMessage="If you're unable to fulfill the rectification request for any reason, drag'n drop the card here"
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

RectifyRequests.defaultProps = {
  boards: null,
  lists: null,
  selectedBoard: null,
  selectedInitialList: null,
  selectedFinalList: null,
  selectedErrorList: null,
};

RectifyRequests.propTypes = {
  boards: arrayOf(shape({label: string, value: string})),
  lists: arrayOf(shape({label: string, value: string})),
  selectedBoard: string,
  selectedInitialList: string,
  selectedFinalList: string,
  selectedErrorList: string,
  onChange: func.isRequired,
  disabled: bool.isRequired,
};
