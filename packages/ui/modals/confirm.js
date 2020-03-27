import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Text, Box, Layer, CheckBox} from 'grommet';
import styled from 'styled-components';
import {Close} from 'grommet-icons';
import Button from '../components/button';
import FormattedText from '../components/formatted-text';
import AsyncButton from '../components/async-button';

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

const ConfirmModal = ({
  alert,
  onDismiss,
  onClose,
  onConfirm,
  renderHeader,
  renderBody,
  confirmText,
  cancelText,
  requiresDoubleConfirm,
  disabled,
  pending,
  testId,
}) => {
  const [canClickConfirm, setCanClickConfirm] = useState(
    !requiresDoubleConfirm,
  );

  return (
    <StyledLayer
      margin={{
        top: 'xlarge',
      }}
      onEsc={onClose || onDismiss}
      onClickOutside={onClose || onDismiss}
      position="top"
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
      <Box pad={{horizontal: 'large', bottom: 'small'}}>{renderBody()}</Box>
      <Box
        border={{side: 'top', color: 'light-3'}}
        pad={{horizontal: 'large', bottom: 'large'}}
      >
        {requiresDoubleConfirm && (
          <Box direction="row" pad={{top: 'medium'}} gap="medium">
            <CheckBox
              checked={canClickConfirm}
              onChange={() => setCanClickConfirm(currentValue => !currentValue)}
              data-test-id={`${testId}-confirm-checkbox`}
            />
            <FormattedText
              id="modal.confirm.double"
              defaultMessage="I have read and understand"
            />
          </Box>
        )}
        <Box
          direction="row"
          pad={{top: 'medium'}}
          align="center"
          justify="between"
        >
          <Button
            width="160px"
            outline
            disabled={pending}
            label={
              <Text color="dark-2" size="large">
                {cancelText}
              </Text>
            }
            testId={`${testId}-cancel-btn`}
            onClick={onDismiss}
          />
          <AsyncButton
            width="160px"
            pending={pending}
            disabled={pending || disabled || !canClickConfirm}
            onClick={onConfirm}
            color="light-1"
            background={requiresDoubleConfirm || alert ? 'alert' : 'primary'}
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

ConfirmModal.defaultProps = {
  onClose: null,
  confirmText: 'Continue',
  cancelText: 'Cancel',
  requiresDoubleConfirm: false,
  alert: false,
  disabled: false,
  pending: false,
};

ConfirmModal.propTypes = {
  onClose: PropTypes.func,
  onDismiss: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
  renderHeader: PropTypes.func.isRequired,
  renderBody: PropTypes.func.isRequired,
  confirmText: PropTypes.string,
  cancelText: PropTypes.string,
  requiresDoubleConfirm: PropTypes.bool,
  alert: PropTypes.bool,
  disabled: PropTypes.bool,
  pending: PropTypes.bool,
  testId: PropTypes.string.isRequired,
};

export default ConfirmModal;
