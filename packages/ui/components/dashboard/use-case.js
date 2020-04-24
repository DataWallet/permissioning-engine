/* eslint-disable import/no-unresolved */
import React, {useState} from 'react';
import styled from 'styled-components';
import {Box, Button, Collapsible, Text} from 'grommet';
import {Edit, Trash} from 'grommet-icons';
import PropTypes from 'prop-types';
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

const RoundedBox = styled(Box)`
  border-radius: 0;
  border-bottom-left-radius: ${props => (props.lastElement ? '22px' : 0)};
  border-bottom-right-radius: ${props => (props.lastElement ? '22px' : 0)};
`;

const UseCase = ({
  id,
  dataPointGroups,
  longDescription,
  onEditClick,
  onDeleteClick,
  title,
  shortDescription,
  requiredMessage,
  lastElement,
  isDraft,
}) => {
  const [showMore, setShowMore] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(null);

  if (!id) return <></>; // need this because react-beautiful-dnd crashes if id is not set

  return (
    <>
      <RoundedBox
        background="white"
        elevation="none"
        border={
          dataPointGroups.length > 0 && !lastElement
            ? {side: 'bottom', color: 'light-2'}
            : null
        }
        lastElement={lastElement}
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
              <Box margin={{bottom: 'large'}}>
                <Box direction="row" align="center">
                  <Text weight={500} size="large">
                    {title}
                  </Text>
                  <Box pad={{top: 'xxsmall', left: 'small'}}>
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
                <Box
                  direction="row"
                  align="center"
                  gap="xsmall"
                  pad={{top: 'medium'}}
                >
                  <Text size="small" color="dark-2">
                    Public ID:
                  </Text>
                  <PlainClipboard
                    value={id}
                    iconProps={{
                      size: 'small',
                      color: 'dark-2',
                      style: {
                        // paddingTop: '2px',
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
            <Box>
              <Box
                direction="row"
                flex={{shrink: 0, grow: 0}}
                pad={{top: 'xsmall', bottom: 'small'}}
                justify="end"
                gap="small"
              >
                <HoverableIcon color="primary">
                  <Button plain onClick={() => onEditClick({useCaseId: id})}>
                    <Edit size="medium" />
                  </Button>
                </HoverableIcon>
                <HoverableIcon color="status-critical">
                  <Button plain onClick={() => setConfirmModalOpen(id)}>
                    <Trash size="medium" />
                  </Button>
                </HoverableIcon>
              </Box>
              <Box>
                {dataPointGroups && dataPointGroups.length > 0 && (
                  <Text color="primary" weight={500}>
                    {dataPointGroups.length} data object
                    {dataPointGroups.length > 1 ? 's' : ''}
                  </Text>
                )}
                <Box pad={{top: 'large'}}>
                  {requiredMessage && (
                    <Box
                      align="center"
                      justify="center"
                      flex={{shrink: 0}}
                      margin={{bottom: 'small'}}
                      background="status-warning"
                      round="medium"
                    >
                      <Badge
                        label={
                          <Text color="white" size="small" weight={400}>
                            Required
                          </Text>
                        }
                      />
                    </Box>
                  )}
                </Box>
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
      </RoundedBox>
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
  requiredMessage: '',
};

UseCase.propTypes = {
  onEditClick: PropTypes.func.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  id: PropTypes.string.isRequired,
  isDraft: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  longDescription: PropTypes.string,
  shortDescription: PropTypes.string.isRequired,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
    }),
  ).isRequired,
  requiredMessage: PropTypes.string,
  lastElement: PropTypes.string.isRequired,
};

export default UseCase;
