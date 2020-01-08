import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Button} from 'grommet';
import styled from 'styled-components';
import {TwitterPicker} from 'react-color';
import FormattedText from '../../../components/formatted-text';

const Popover = styled(Box).attrs(({isOpen}) => ({
  style: {
    visibility: isOpen ? 'visible' : 'hidden',
  },
}))`
  position: absolute;
  margin-top: -6.5rem;
  margin-left: -15.2rem;
`;

const Cover = styled(Box)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
`;

export default function ColorSettings({colors, onColorChange}) {
  const [openedIndex, setOpenedIndex] = useState(-1);

  return (
    <Box
      justify="between"
      gap="medium"
      pad={{vertical: 'large', horizontal: 'large'}}
    >
      <Box border={{side: 'bottom', color: 'light-2'}}>
        <FormattedText
          id="admin-colors-settings.title"
          defaultMessage="Colors"
          weight={500}
          size="xxlarge"
          margin={{bottom: 'xsmall'}}
        />
      </Box>
      {colors.map((color, idx) => (
        <Box
          border={{side: 'bottom', color: 'light-2'}}
          direction="row"
          justify="between"
        >
          <Box>
            <FormattedText
              id={`admin-colors-settings.${color.translationId}-title`}
              defaultMessage={color.title}
              weight={500}
              size="large"
              margin={{bottom: 'xsmall'}}
            />
            <FormattedText
              id={`admin-colors-settings.${color.translationId}-description`}
              defaultMessage={color.description}
              weight={400}
              size="medium"
              color="dark-2"
              margin={{bottom: 'xsmall'}}
            />
          </Box>
          <Box>
            <Button
              plain
              onClick={() => setOpenedIndex(idx)}
              label={
                <Box
                  round="small"
                  background={color.selectedColor}
                  width="35px"
                  disableReposition
                  height="35px"
                />
              }
            />
            <Popover
              padding={10}
              contentDestination={<Box />}
              onClickOutside={() => setOpenedIndex(-1)}
              position="bottom"
              isOpen={idx === openedIndex}
            >
              {openedIndex === idx && (
                <Cover plain onClick={() => setOpenedIndex(-1)} />
              )}
              {openedIndex === idx && (
                <TwitterPicker
                  onChangeComplete={onColorChange(idx)}
                  color={color.selectedColor}
                  triangle="hide"
                />
              )}
            </Popover>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

ColorSettings.propTypes = {
  colors: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      selectedColor: PropTypes.string,
      translationId: PropTypes.string,
    }),
  ).isRequired,
  onColorChange: PropTypes.func.isRequired,
};
