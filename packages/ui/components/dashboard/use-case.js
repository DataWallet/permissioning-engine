/* eslint-disable import/no-unresolved */
import React, {useState} from 'react';
import styled from 'styled-components';
import {Box, Button, Collapsible, Text} from 'grommet';
import keys from 'lodash/keys';
import values from 'lodash/values';
import PropTypes from 'prop-types';
import {Draggable} from 'react-beautiful-dnd';
import RequiredActive from '../../svg/required-color';
import WarningActive from '../../svg/warning-color';
import Required from '../../svg/required';
import Warning from '../../svg/warning';
import Toggle from '../toggle';
import PopoverMenu from '../popover-menu';
import FormattedText from '../formatted-text';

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
}) => {
  const [showMore, setShowMore] = useState(false);

  if (!id) return <></>; // need this because react-beautiful-dnd crashes if id is not set

  return (
    <Draggable key={id} draggableId={id} index={index}>
      {(provided, {isDragging}) => (
        <Box
          background="light-1"
          elevation={isDragging ? 'medium' : 'none'}
          round={{size: '22px'}}
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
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
                  <Text weight={500} size="xlarge" margin={{bottom: 'xsmall'}}>
                    {title}
                  </Text>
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
              <Box gap="small" direction="row">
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
                      onClick: () => onDeleteClick({id}),
                    },
                  ]}
                />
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
            border={{
              side:
                dataPointGroups && keys(dataPointGroups).length
                  ? 'horizontal'
                  : 'bottom',
              color: isDragging ? 'transparent' : 'light-2',
            }}
            flex={{grow: 1}}
            wrap
            gap="small"
          >
            {dataPointGroups &&
              keys(dataPointGroups).map(key => (
                <Box
                  key={key}
                  align="center"
                  justify="center"
                  flex={{shrink: 0}}
                  margin={{bottom: 'small'}}
                  background="light-2"
                  round="medium"
                >
                  <Badge
                    type="label"
                    label={
                      <Text color="dark-2" size="small" weight={400}>
                        {dataPointGroups[key].title}
                      </Text>
                    }
                  />
                </Box>
              ))}
          </Box>
        </Box>
      )}
    </Draggable>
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
};

export default UseCase;
