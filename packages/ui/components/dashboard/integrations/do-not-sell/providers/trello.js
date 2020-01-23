import React from 'react';
import {Box, Markdown} from 'grommet';
import {func, arrayOf, shape, string, bool} from 'prop-types';
import AutoComplete from '../../../../select';
import FormattedText from '../../../../formatted-text';
import {Section} from '../../common';

const DownloadBaseId = `integrations.providers.trello.download`;
export default function DoNotSell({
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
          defaultMessage="Choose an __error__ column"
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

DoNotSell.defaultProps = {
  boards: null,
  lists: null,
  selectedBoard: null,
  selectedInitialList: null,
  selectedFinalList: null,
  selectedErrorList: null,
};

DoNotSell.propTypes = {
  boards: arrayOf(shape({label: string, value: string})),
  lists: arrayOf(shape({label: string, value: string})),
  selectedBoard: string,
  selectedInitialList: string,
  selectedFinalList: string,
  selectedErrorList: string,
  onChange: func.isRequired,
  disabled: bool.isRequired,
};
