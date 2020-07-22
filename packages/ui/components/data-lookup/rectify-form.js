import React, {forwardRef} from 'react';
import styled from 'styled-components';
import {Box} from 'grommet';
import PropTypes from 'prop-types';

import RoundedBox from '../rounded-box';
import FormattedText from '../formatted-text';
import TextArea from '../text-area';

const FieldGroup = styled(Box)``;

const RectifyForm = ({rectify, error, setRectify, omitHeader}) => {
  return (
    <RoundedBox
      withShadow={false}
      render={() => (
        <Box width="606px">
          {omitHeader ? null : (
            <Box pad="large">
              <Box direction="row" align="center" margin={{bottom: 'small'}}>
                <FormattedText id="rectify.title" size="21px" weight={500} />
              </Box>

              <FormattedText id="rectify.subtitle" size="14px" color="dark-2" />
            </Box>
          )}
          <Box pad="large" border={{side: 'top', color: 'dark-4'}}>
            <FieldGroup margin={{bottom: 'small'}}>
              <TextArea
                placeholder="Your rectifications"
                value={rectify || ''}
                error={Boolean(error)}
                onChange={({target: {value}}) => setRectify(value)}
                minLines={10}
              />
            </FieldGroup>
            {Boolean(error) && (
              <Box pad={{left: 'small'}}>
                <FormattedText id="rectify.error" color="alert" />
              </Box>
            )}
          </Box>
        </Box>
      )}
    />
  );
};

RectifyForm.defaultProps = {
  rectify: null,
  error: null,
  omitHeader: false,
};

RectifyForm.propTypes = {
  rectify: PropTypes.string,
  error: PropTypes.string,
  setRectify: PropTypes.func.isRequired,
  omitHeader: PropTypes.bool,
};

export default forwardRef((props, ref) => (
  <div ref={ref}>
    <RectifyForm {...props} />
  </div>
));
