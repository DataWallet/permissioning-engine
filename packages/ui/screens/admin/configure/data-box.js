import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text, Button} from 'grommet';
import styled from 'styled-components';
import {Draggable} from 'react-beautiful-dnd';
import PopoverMenu from '../../../components/popover-menu';
import FormattedText from '../../../components/formatted-text';
import ConfirmModal from '../../../modals/confirm';

const Badge = styled(Button)`
  cursor: unset;
  > span {
    /*
      idk why it needs to be 18px to be perfectly centered
      maybe capital letters?
    */
    line-height: 18px;
  }
`;

export default function DataBox({
  id,
  title,
  name,
  description,
  index,
  lastElement,
  onEditClick,
  onDeleteClick,
  dataSources,
  deleteConfirmationText,
}) {
  const [confirmModalOpen, setConfirmModalOpen] = useState(null);
  if (!id) return <></>; // need this because react-beautiful-dnd crashes if id is not set
  return (
    <>
      <Draggable key={id} draggableId={id} index={index}>
        {(provided, {isDragging}) => (
          <Box
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            background="light-1"
            border={!lastElement ? {side: 'bottom', color: 'light-2'} : null}
            elevation={isDragging ? 'small' : 'none'}
            round={lastElement || isDragging ? '22px' : '0px'}
            pad={{vertical: 'medium'}}
          >
            <Box direction="row" justify="between" pad={{horizontal: 'large'}}>
              <Text size="large" weight={500}>
                {title || name}
              </Text>
              <PopoverMenu
                items={[
                  {
                    id: 'edit',
                    label: (
                      <FormattedText
                        id="data-box.edit-btn"
                        defaultMessage="Edit"
                      />
                    ),
                    onClick: onEditClick,
                  },
                  {
                    id: 'delete',
                    label: (
                      <FormattedText
                        id="data-box.delete-btn"
                        defaultMessage="Delete"
                      />
                    ),
                    onClick: onDeleteClick,
                  },
                ]}
              />
            </Box>
            <Box>
              <Box pad={{horizontal: 'large'}}>
                <Text color="dark-2" weight={400} margin={{bottom: 'small'}}>
                  {description}
                </Text>
              </Box>
              {dataSources.length && (
                <Box
                  pad={{horizontal: 'medium', top: 'medium'}}
                  border={
                    !lastElement
                      ? {
                          side: 'top',
                          color: 'light-2',
                        }
                      : null
                  }
                  direction="row"
                  gap="small"
                >
                  {dataSources.map(ds => (
                    <Box
                      key={ds.id}
                      align="center"
                      justify="center"
                      flex={{shrink: 0}}
                      margin={{bottom: 'small'}}
                      background="light-2"
                      round="medium"
                      width="xsmall"
                    >
                      <Badge
                        type="label"
                        label={
                          <Text color="dark-2" size="small" weight={400}>
                            {ds.title}
                          </Text>
                        }
                      />
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </Box>
        )}
        {confirmModalOpen && (
          <ConfirmModal
            alert
            onDismiss={() => setConfirmModalOpen(null)}
            renderHeader={() => (
              <Box>
                <FormattedText
                  size="xxlarge"
                  weight="500"
                  margin={{bottom: 'xsmall'}}
                  id="delete-confirmation.title"
                  defaultMessage="Warning!"
                />
              </Box>
            )}
            renderBody={() => (
              <Box>
                <FormattedText
                  size="large"
                  weight="500"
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
      </Draggable>
    </>
  );
}

DataBox.defaultProps = {
  dataSources: [],
};

DataBox.propTypes = {
  index: PropTypes.number.isRequired,
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  lastElement: PropTypes.bool.isRequired,
  dataSources: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      title: PropTypes.string,
      description: PropTypes.string,
    }),
  ),
  deleteConfirmationText: PropTypes.string.isRequired,
};
