/* eslint-disable react/forbid-prop-types */
import React, {Fragment} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {DragDropContext, Droppable} from 'react-beautiful-dnd';
import {AddCircle, More} from 'grommet-icons';
import {Box, Text} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';

const EditBtn = styled(Button)`
  position: absolute;
  top: 20px;
  right: 35px;
  height: 32px;
`;

const BgBox = styled(Box)`
  position: absolute;
  opacity: 0.1;
`;
const ButtonContainer = styled(Box)`
  z-index: 9;
`;
const BgContainerBox = styled(Box)`
  position: relative;
`;

export default function ConfigurationBox({
  id,
  addBtnConfig,
  data,
  fetching,
  description,
  title,
  tipText,
  dataKey,
  locked,
  dataComponent,
  onDataEditClick,
  onDataDeleteClick,
  dataDisplayOrder,
  onSectionEditClick,
  onDataDragEnd,
}) {
  const handleDataEdit = dataItem => {
    return onDataEditClick({...dataItem});
  };

  const handleAddBtnClick = () => {
    return addBtnConfig.onClick();
  };

  const onDragEnd = result => {
    const {draggableId, destination, source} = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    dataDisplayOrder.splice(source.index, 1);
    dataDisplayOrder.splice(destination.index, 0, draggableId);

    onDataDragEnd({list: dataDisplayOrder, dataKey});
  };

  return (
    <Box>
      <Box margin={{bottom: 'large'}} pad={{horizontal: 'large', top: 'small'}}>
        <Box direction="row" justify="between">
          {title}
          {!locked && (
            <EditBtn
              outline
              onClick={onSectionEditClick}
              label={
                <FormattedText
                  id="admin-configure.edit"
                  defaultMessage="Edit"
                  color="dark-2"
                />
              }
            />
          )}
        </Box>
        <Text size="large" color="dark-2" margin={{bottom: 'small'}}>
          {description}
        </Text>
      </Box>
      <BgContainerBox>
        <BgBox background="primary" fill />
        <Box
          pad={{horizontal: 'large', vertical: 'medium'}}
          direction="row"
          justify="between"
        >
          <Box width="medium">
            <Box
              width="26px"
              height="16px"
              background="primary"
              round="xsmall"
              align="center"
              margin={{bottom: 'small'}}
            >
              <FormattedText
                id="admin-configure-category.tip"
                defaultMessage="Tip"
                color="light-1"
                size="small"
                weight={500}
              />
            </Box>
            <Box>{tipText}</Box>
          </Box>
          <ButtonContainer width="15em">
            <Button
              primary
              onClick={handleAddBtnClick}
              icon={<AddCircle color="light-1" />}
              reverseIcon
              label={addBtnConfig.label}
            />
          </ButtonContainer>
        </Box>
      </BgContainerBox>
      {fetching ? (
        <Box align="center" justify="center" pad="medium">
          <More color="dark-3" size="medium" />
        </Box>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId={String(id)}>
            {provided => (
              <Box ref={provided.innerRef} {...provided.droppableProps}>
                {(dataDisplayOrder || []).map((dataId, index) => (
                  <Fragment key={dataId}>
                    {dataComponent({
                      dataId,
                      index,
                      lastElement: index === dataDisplayOrder.length - 1,
                      onEditClick: () => handleDataEdit(data[dataId]),
                      onDeleteClick: () => onDataDeleteClick({id: dataId}),
                      ...data[dataId],
                    })}
                  </Fragment>
                ))}
                {provided.placeholder}
              </Box>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </Box>
  );
}
ConfigurationBox.defaultProps = {
  data: null,
  description: null,
  locked: false,
};
ConfigurationBox.propTypes = {
  id: PropTypes.number.isRequired,
  dataKey: PropTypes.string.isRequired,
  dataComponent: PropTypes.func.isRequired,
  locked: PropTypes.bool,
  dataDisplayOrder: PropTypes.arrayOf(PropTypes.string).isRequired,
  onDataDragEnd: PropTypes.func.isRequired,
  onSectionEditClick: PropTypes.func.isRequired,
  addBtnConfig: PropTypes.shape({
    onClick: PropTypes.func.isRequired,
    label: PropTypes.node.isRequired,
  }).isRequired,
  data: PropTypes.object,
  fetching: PropTypes.bool.isRequired,
  description: PropTypes.string,
  title: PropTypes.node.isRequired,
  tipText: PropTypes.node.isRequired,
  onDataEditClick: PropTypes.func.isRequired,
  onDataDeleteClick: PropTypes.func.isRequired,
};
