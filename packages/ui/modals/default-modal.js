import React from 'react';
import PropTypes from 'prop-types';
import {Text, Box, Layer} from 'grommet';
import styled from 'styled-components';
import {Close} from 'grommet-icons';
import Button from '../components/button';

const StyledLayer = styled(Layer)`
  border-radius: 18px;
  position: relative;
  width: 420px;
  background: white;
`;

const CloseBtnContainer = styled(Box)`
  position: absolute;
  top: 0px;
  right: 10px;
`;

const DefaultModal = ({
  onDismiss,
  onConfirm,
  renderHeader,
  renderBody,
  confirmText,
  cancelText,
  testId,
  disabled,
  ignoreOutClick,
  onClose,
  ...props
}) => {
  return (
    <StyledLayer
      margin={{
        top: 'xlarge',
      }}
      onEsc={onDismiss}
      onClickOutside={ignoreOutClick ? null : onDismiss}
      position="top"
      {...props}
    >
      <Box
        pad={{horizontal: 'large', top: 'large', bottom: 'small'}}
        direction="row"
        justify="between"
        flex={{shrink: 0}}
      >
        {renderHeader()}
        <CloseBtnContainer>
          <Button
            onClick={onClose || onDismiss}
            icon={<Close size="small" />}
            plain
            testId={`${testId}-cancel-btn`}
          />
        </CloseBtnContainer>
      </Box>
      <Box pad={{bottom: 'small'}}>{renderBody()}</Box>
      <Box
        border={{side: 'top', color: 'light-3'}}
        pad={{horizontal: 'large', bottom: 'large'}}
      >
        <Box
          direction="row"
          pad={{top: 'medium'}}
          align="center"
          justify="between"
        >
          <Button
            width="160px"
            outline
            label={
              <Text color="dark-2" size="large">
                {cancelText}
              </Text>
            }
            testId={`${testId}-cancel-btn`}
            onClick={onDismiss}
          />
          <Button
            disabled={disabled}
            width="160px"
            onClick={onConfirm}
            background="primary"
            label={
              <Text color="light-1" size="large">
                {confirmText}
              </Text>
            }
            testId={`${testId}-confirm-btn`}
          />
        </Box>
      </Box>
    </StyledLayer>
  );
};

DefaultModal.defaultProps = {
  confirmText: 'Continue',
  cancelText: 'Cancel',
  disabled: false,
  onClose: null,
  ignoreOutClick: false,
};

DefaultModal.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  renderHeader: PropTypes.func.isRequired,
  renderBody: PropTypes.func.isRequired,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  disabled: PropTypes.bool,
  onClose: PropTypes.func,
  ignoreOutClick: PropTypes.bool,
  testId: PropTypes.string.isRequired,
};

export default DefaultModal;
