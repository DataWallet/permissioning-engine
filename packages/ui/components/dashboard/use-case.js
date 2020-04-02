/* eslint-disable import/no-unresolved */
import React, {useState} from 'react';
import styled from 'styled-components';
import {Box, Button, Collapsible, Text} from 'grommet';
import values from 'lodash/values';
import PropTypes from 'prop-types';
import {Draggable} from 'react-beautiful-dnd';
import RequiredActive from '../../svg/required-color.svg';
import WarningActive from '../../svg/warning-color.svg';
import Required from '../../svg/required.svg';
import Warning from '../../svg/warning.svg';
import Toggle from '../toggle';
import DefaultPopoverMenu from '../popover-menu';
import FormattedText from '../formatted-text';
import ConfirmModal from '../../modals/confirm';
import {PlainClipboard} from '../clipboard';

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

const RoundedBox = styled(Box)`
  border-radius: ${props => (props.isDragging ? '22px !important' : 0)};
  border-bottom-left-radius: ${props => (props.lastElement ? '22px' : 0)};
  border-bottom-right-radius: ${props => (props.lastElement ? '22px' : 0)};
`;

const UseCase = ({
  id,
  index,
  dataPointGroups,
  longDescription,
  onToggleChange,
  onEditClick,
  onDeleteClick,
  title,
  optInByDefault,
  shortDescription,
  requiredMessage,
  warningMessage,
  lastElement,
}) => {
  const [showMore, setShowMore] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(null);

  if (!id) return <></>; // need this because react-beautiful-dnd crashes if id is not set

  return (
    <>
      <Draggable key={id} draggableId={id} index={index}>
        {(provided, {isDragging}) => (
          <RoundedBox
            background="light-1"
            elevation={isDragging ? 'medium' : 'none'}
            ref={provided.innerRef}
            border={
              dataPointGroups.length > 0 && !lastElement
                ? {side: 'bottom', color: 'light-2'}
                : null
            }
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            lastElement={lastElement}
            isDragging={isDragging}
          >
            <Box
              direction="row"
              align="center"
              flex={{grow: 1}}
              pad={{top: 'large'}}
            >
              <Box
                direction="row"
                width="100vw"
                justify="between"
                pad={{horizontal: 'large'}}
              >
                <Box>
                  <Box margin={{bottom: 'large'}} gap="small">
                    <Text weight={500} size="xlarge">
                      {title}
                    </Text>
                    <Box direction="row" align="center" gap="small">
                      <Text size="small" color="dark-2">
                        Public ID:
                      </Text>
                      <PlainClipboard
                        value={id}
                        iconProps={{
                          size: 'small',
                          color: 'dark-2',
                          style: {
                            paddingTop: '2px',
                          },
                        }}
                        textProps={{
                          weight: 400,
                          size: 'small',
                          color: 'dark-2',
                          style: {
                            paddingRight: '10px',
                            fontFamily: "'GT-America-Mono', monospace",
                          },
                        }}
                      />
                    </Box>
                    <Box direction="row" gap="small">
                      {requiredMessage ? <RequiredActive /> : <Required />}
                      {warningMessage ? <WarningActive /> : <Warning />}
                    </Box>
                  </Box>
                  <Box pad={{bottom: 'small'}}>
                    <Text color="dark-2">{shortDescription}</Text>
                    {longDescription && (
                      <Button
                        plain
                        onClick={() => setShowMore(!showMore)}
                        label={
                          <Text color="primary">
                            {showMore ? 'Learn less' : 'Learn more'}
                          </Text>
                        }
                      />
                    )}
                  </Box>
                </Box>
                <Box
                  gap="small"
                  direction="row"
                  flex={{shrink: 0, grow: 0}}
                  pad={{top: 'xsmall'}}
                >
                  <Box pad={{top: 'xsmall'}}>
                    <Toggle
                      checked={optInByDefault}
                      onChange={checked =>
                        onToggleChange({
                          checked,
                          useCaseId: id,
                          title,
                          longDescription,
                          shortDescription,
                          requiredMessage,
                          warningMessage,
                          dataPointGroups: values(dataPointGroups),
                        })
                      }
                    />
                  </Box>
                  <Box>
                    <DefaultPopoverMenu
                      items={[
                        {
                          id: 'edit',
                          label: (
                            <FormattedText
                              id="data-box.edit-btn"
                              defaultMessage="Edit"
                            />
                          ),
                          onClick: () => onEditClick({useCaseId: id}),
                        },
                        {
                          id: 'delete',
                          label: (
                            <FormattedText
                              id="data-box.delete-btn"
                              defaultMessage="Delete"
                            />
                          ),
                          onClick: () => setConfirmModalOpen(id),
                        },
                      ]}
                    />
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box flex={{grow: 1}} pad={{bottom: 'medium', horizontal: 'large'}}>
              <Collapsible open={showMore}>
                <Box pad={{vertical: 'small'}} width="large">
                  <Text wordBreak="break-all">{longDescription}</Text>
                </Box>
              </Collapsible>
            </Box>
            <Box
              direction="row"
              pad={{horizontal: 'medium', vertical: 'medium'}}
              border={
                dataPointGroups && dataPointGroups.length > 0
                  ? {
                      side: 'top',
                      color: isDragging ? 'transparent' : 'light-2',
                    }
                  : null
              }
              flex={{grow: 1}}
              wrap
              gap="small"
            >
              {dataPointGroups &&
                dataPointGroups.map(entry => (
                  <Box
                    key={entry.id}
                    align="center"
                    justify="center"
                    flex={{shrink: 0}}
                    margin={{bottom: 'small'}}
                    background="light-2"
                    round="medium"
                  >
                    <Badge
                      label={
                        <Text color="dark-2" size="small" weight={400}>
                          {entry.title}
                        </Text>
                      }
                    />
                  </Box>
                ))}
            </Box>
          </RoundedBox>
        )}
      </Draggable>
      {confirmModalOpen && (
        <ConfirmModal
          alert
          onDismiss={() => setConfirmModalOpen(null)}
          renderHeader={() => (
            <Box>
              <FormattedText
                size="xxlarge"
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
                size="large"
                weight={500}
                color="dark-2"
                margin={{bottom: 'xsmall'}}
                id="delete-confirmation.subtitle"
                defaultMessage="Are you sure you want to delete this use case?"
              />
            </Box>
          )}
          onConfirm={onDeleteClick}
        />
      )}
    </>
  );
};

UseCase.defaultProps = {
  longDescription: '',
  warningMessage: '',
  requiredMessage: '',
};

UseCase.propTypes = {
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  longDescription: PropTypes.string,
  shortDescription: PropTypes.string.isRequired,
  onToggleChange: PropTypes.func.isRequired,
  optInByDefault: PropTypes.bool.isRequired,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
    }),
  ).isRequired,
  requiredMessage: PropTypes.string,
  warningMessage: PropTypes.string,
  lastElement: PropTypes.string.isRequired,
};

export default UseCase;
