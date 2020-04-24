import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Trash, Edit} from 'grommet-icons';
import styled from 'styled-components';
import {Box, Text, Button} from 'grommet';
import FormattedText from '../../../components/formatted-text';
import ConfirmModal from '../../../modals/confirm';

const HoverableIcon = styled.div`
  svg {
    stroke: ${props => props.theme.global.colors['dark-2']};
  }
  &:hover {
    svg {
      stroke: ${props => props.theme.global.colors[props.color]};
    }
  }
`;

export default function DataBox({
  id,
  title,
  name,
  isDraft,
  description,
  lastElement,
  onEditClick,
  onDeleteClick,
  deleteConfirmationText,
}) {
  const [confirmModalOpen, setConfirmModalOpen] = useState(null);
  if (!id) return null;

  return (
    <>
      <Box
        border={!lastElement ? {side: 'bottom', color: 'light-1'} : null}
        round={lastElement ? '22px' : '0px'}
        pad={{vertical: 'medium'}}
      >
        <Box direction="row" justify="between" pad={{horizontal: 'large'}}>
          <Box direction="row" gap="xsmall" align="center">
            <Text size="large" weight={500} color="dark-1">
              {title || name}
            </Text>
            <Box pad={{top: 'xxsmall'}}>
              {typeof isDraft === 'boolean' && (
                <Text
                  size="small"
                  weight={500}
                  color={isDraft ? 'primary' : 'light-4'}
                >
                  {isDraft ? 'DRAFT' : 'PUBLISHED'}
                </Text>
              )}
            </Box>
          </Box>
          <Box direction="row" gap="small">
            <HoverableIcon color="primary">
              <Button plain onClick={onEditClick}>
                <Edit size="medium" />
              </Button>
            </HoverableIcon>
            <HoverableIcon color="status-critical">
              <Button plain onClick={() => setConfirmModalOpen(id)}>
                <Trash size="medium" />
              </Button>
            </HoverableIcon>
          </Box>
        </Box>
        <Box pad={{left: 'large', top: 'xsmall'}} width="392px">
          <Text
            color="dark-3"
            size="small"
            weight={400}
            margin={{bottom: 'small'}}
          >
            {description}
          </Text>
        </Box>
      </Box>
      {confirmModalOpen && (
        <ConfirmModal
          alert
          onDismiss={() => setConfirmModalOpen(null)}
          renderHeader={() => (
            <Box>
              <FormattedText
                size="large"
                weight={500}
                margin={{bottom: 'xsmall'}}
                id="delete-confirmation.title"
                defaultMessage="Warning!"
              />
            </Box>
          )}
          renderBody={() => (
            <Box>
              <FormattedText
                size="medium"
                weight={500}
                color="dark-2"
                margin={{bottom: 'xsmall'}}
                id="delete-confirmation.subtitle"
                defaultMessage={deleteConfirmationText}
              />
            </Box>
          )}
          onConfirm={onDeleteClick}
        />
      )}
    </>
  );
}

DataBox.defaultProps = {
  // dataSources: [],
  name: null,
  title: null,
  isDraft: false,
};

DataBox.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string,
  title: PropTypes.string,
  isDraft: PropTypes.bool,
  description: PropTypes.string.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  lastElement: PropTypes.bool.isRequired,
  // dataSources: PropTypes.arrayOf(
  //   PropTypes.shape({
  //     id: PropTypes.number,
  //     title: PropTypes.string,
  //     description: PropTypes.string,
  //   }),
  // ),
  deleteConfirmationText: PropTypes.string.isRequired,
};
