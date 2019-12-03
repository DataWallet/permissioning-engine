/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {FormNextLink} from 'grommet-icons';
import FormattedText from '../../../components/formatted-text';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from './crossed-text';
import ErrorText from './error-text';

const Unchanged = () => <i> (Unchanged)</i>;

const DefaultDiffBox = ({dataType, diff, errors, children}) => {
  return (
    <Box
      round="small"
      border={{color: 'light-5'}}
      width="xlarge"
      margin={{vertical: 'medium'}}
      overflow="hidden"
    >
      <Box pad={{horizontal: 'medium', vertical: 'medium'}}>
        <FormattedText
          weight={500}
          size="large"
          id="versions.diff-box-text"
          defaultMessage={`${DIFF_BOX_TYPES[diff.type].text} ${dataType}`}
        />
      </Box>
      {diff.type === 'EDIT' && (
        <Box
          background={DIFF_BOX_TYPES[diff.type].color}
          gap="small"
          border={{side: 'bottom', color: 'dark-4'}}
        >
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Title
              {diff.prevTitle === diff.title && <Unchanged />}
            </Text>
            {diff.prevTitle !== diff.title && (
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {diff.prevTitle}
              </CrossedText>
            )}
            <Text
              wordBreak="break-all"
              weight={500}
              size="large"
              margin={{top: 'small'}}
            >
              {diff.title}
            </Text>
          </Box>
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Description
              {diff.prevDescription === diff.description && <Unchanged />}
            </Text>
            {diff.prevDescription !== diff.description && (
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {diff.prevDescription}
              </CrossedText>
            )}
            <Text
              wordBreak="break-all"
              weight={500}
              size="large"
              margin={{top: 'small'}}
            >
              {diff.description}
            </Text>
          </Box>
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Order
              {diff.displayOrderIndex[0] === diff.displayOrderIndex[1] && (
                <Unchanged />
              )}
            </Text>
            <Box direction="row" gap="xsmall">
              {diff.displayOrderIndex[0] !== diff.displayOrderIndex[1] && (
                <>
                  <CrossedText size="large" weight={500}>
                    {diff.displayOrderIndex[0]}
                  </CrossedText>
                  <FormNextLink size="medium" />
                </>
              )}
              <Text size="large" weight={500}>
                {diff.displayOrderIndex[1]}
              </Text>
            </Box>
          </Box>
          {children}
        </Box>
      )}
      {diff.type !== 'EDIT' && (
        <Box
          background={DIFF_BOX_TYPES[diff.type].color}
          pad={{horizontal: 'medium', vertical: 'medium'}}
          gap="small"
          border={{side: 'bottom', color: 'dark-4'}}
        >
          <Text size="large" weight={500}>
            {diff.title}
          </Text>
        </Box>
      )}
      {Object.keys(errors).length > 0 && (
        <Box
          background={DIFF_BOX_TYPES.DELETE.color}
          pad={{horizontal: 'medium', vertical: 'medium'}}
          gap="small"
          border={{side: 'bottom', color: 'dark-4'}}
        >
          <Text weight={500} color="dark-2">
            Errors
          </Text>
          {Object.keys(errors).map(key => (
            <ErrorText key={key}>{errors[key]}</ErrorText>
          ))}
        </Box>
      )}
    </Box>
  );
};

DefaultDiffBox.defaultProps = {
  errors: {},
  children: null,
};

DefaultDiffBox.propTypes = {
  dataType: PropTypes.string.isRequired,
  diff: PropTypes.shape({
    type: PropTypes.string,
    prevTitle: PropTypes.string,
    prevDescription: PropTypes.string,
    title: PropTypes.string,
    displayOrderIndex: PropTypes.arrayOf(PropTypes.string),
    description: PropTypes.string,
  }).isRequired,
  errors: PropTypes.objectOf(PropTypes.string),
  children: PropTypes.node,
};

export default DefaultDiffBox;
