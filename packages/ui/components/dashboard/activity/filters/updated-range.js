import React, {useState, useEffect} from 'react';
import moment from 'moment';
import {START_DATE} from 'react-dates/esm/constants';
import DayPickerRangeController from 'react-dates/esm/components/DayPickerRangeController';
import styled from 'styled-components';

import 'react-dates/initialize';
import 'react-dates/lib/css/_datepicker.css';
import {string, func, bool} from 'prop-types';
import {Text, Box} from 'grommet';
import Button from '../../../button';
import FormattedText from '../../../formatted-text';

const today = moment().set('hours', 0);
const presets = [
  {
    text: 'Reset',
    start: null,
    end: null,
  },
  {
    text: 'Last Week',
    start: moment().subtract(1, 'week'),
    end: today,
  },
  {
    text: 'Last Month',
    start: moment().subtract(1, 'month'),
    end: today,
  },
];

const Cover = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

const CalendarWrapper = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  z-index: 100;

  .DayPickerKeyboardShortcuts_buttonReset {
    display: none;
  }
  .DayPicker_weekHeader_ul {
    margin-top: -6px;
  }
  .CalendarDay__selected,
  .CalendarDay__selected:active,
  .CalendarDay__selected:hover,
  .CalendarDay__selected_span:active,
  .CalendarDay__selected_span:hover {
    background: #8e8e93;
    border-color: #8e8e93;
    color: #fff;
  }
  .CalendarDay__selected_span,
  .CalendarDay__hovered_span,
  .CalendarDay__hovered_span:hover,
  .CalendarDay__hovered_span,
  .CalendarDay__hovered_span:hover {
    background: #efeff4;
    border-color: #efeff4;
    color: #444444;
  }
`;

function isSameDay(a, b) {
  if (!a || !b) {
    return false;
  }
  return a.isSame(b, 'day');
}

function formatDate(date) {
  if (!date) {
    return null;
  }

  const m = moment(date);
  if (isSameDay(m, today)) {
    return 'Today';
  }

  return m.format('DD MMM');
}

export default function UpdatedRange({
  startDate,
  endDate,
  onRangeChange,
  menuOpened,
  onMenuOpen,
}) {
  const [focusedInput, setFocusedInput] = useState(null);

  useEffect(() => {
    if (!menuOpened) {
      setFocusedInput(null);
    }
    if (menuOpened && !focusedInput) {
      setFocusedInput(START_DATE);
    }
  }, [focusedInput, menuOpened]);

  function renderDatePresets() {
    return (
      <Box
        direction="row"
        gap="xsmall"
        pad={{bottom: 'medium', horizontal: 'medium'}}
      >
        {presets.map(preset => {
          const isSelected =
            (preset.start === startDate && preset.end === endDate) ||
            (isSameDay(preset.start, startDate) &&
              isSameDay(preset.end, endDate));

          return (
            <Button
              key={preset.text}
              disabled={isSelected}
              label={<Text size="small">{preset.text}</Text>}
              height="1.5rem"
              onClick={() => {
                onRangeChange({startDate: preset.start, endDate: preset.end});
              }}
            />
          );
        })}
      </Box>
    );
  }

  return (
    <>
      {menuOpened && <Cover onClick={() => onMenuOpen(false)} />}
      <Box style={{position: menuOpened ? 'relative' : null}}>
        <Button
          outline
          round="large"
          height="2.5rem"
          color={startDate || endDate ? 'dark-2' : 'dark-3'}
          onClick={() => {
            onMenuOpen(true);
            setFocusedInput(START_DATE);
          }}
          label={
            startDate || endDate ? (
              <Box direction="row" gap="xsmall" align="center">
                <Text>{formatDate(startDate)}</Text>
                <Text>-</Text>
                <Text>{formatDate(endDate)}</Text>
              </Box>
            ) : (
              <FormattedText
                id="activity.filters.updatedAt"
                color="dark-3"
                defaultMessage="Updated"
              />
            )
          }
        />
        {menuOpened && (
          <CalendarWrapper>
            <DayPickerRangeController
              onDatesChange={value => {
                // if (value.startDate && startDate !== value.startDate) {
                //   onRangeChange(value);
                // }
                // if (value.endDate && endDate !== value.endDate) {
                //   setEndDate(value.endDate);
                // }
                if (value.endDate || value.startDate) {
                  onRangeChange(value);
                }
              }}
              onFocusChange={value => {
                setFocusedInput(value);
                onMenuOpen(!!value);
              }}
              focusedInput={focusedInput}
              startDate={startDate && moment(startDate)}
              endDate={endDate && moment(endDate)}
              isDayHighlighted={day => isSameDay(day, today)}
              renderCalendarInfo={renderDatePresets}
            />
          </CalendarWrapper>
        )}
      </Box>
    </>
  );
}

UpdatedRange.defaultProps = {
  startDate: null,
  endDate: null,
};

UpdatedRange.propTypes = {
  startDate: string,
  endDate: string,
  onRangeChange: func.isRequired,
  menuOpened: bool.isRequired,
  onMenuOpen: func.isRequired,
};
