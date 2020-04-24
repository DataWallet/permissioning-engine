/* eslint-disable react/forbid-prop-types */
import React, {Fragment} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {More} from 'grommet-icons';
import {Box} from 'grommet';
import Button from '../../../components/button';

const ButtonContainer = styled(Box)`
  z-index: 9;
`;
export default function ConfigurationBox({
  addBtnConfig,
  data,
  fetching,
  title,
  locked,
  dataComponent,
  onDataEditClick,
  onDataDeleteClick,
  dataDisplayOrder,
}) {
  const handleDataEdit = dataItem => {
    return onDataEditClick({...dataItem});
  };

  const handleAddBtnClick = () => {
    return addBtnConfig.onClick();
  };

  return (
    <Box>
      <Box
        pad={{horizontal: 'large', vertical: 'large'}}
        border={{side: 'bottom', color: 'light-1'}}
      >
        <Box direction="row" justify="between">
          {title}
          {!locked && (
            <ButtonContainer>
              <Button
                primary
                onClick={handleAddBtnClick}
                label={addBtnConfig.label}
              />
            </ButtonContainer>
          )}
        </Box>
      </Box>
      {fetching ? (
        <Box align="center" justify="center" pad="medium">
          <More color="dark-3" size="medium" />
        </Box>
      ) : (
        <Box>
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
        </Box>
      )}
    </Box>
  );
}
ConfigurationBox.defaultProps = {
  data: null,
  locked: false,
};
ConfigurationBox.propTypes = {
  dataComponent: PropTypes.func.isRequired,
  locked: PropTypes.bool,
  dataDisplayOrder: PropTypes.arrayOf(PropTypes.string).isRequired,
  addBtnConfig: PropTypes.shape({
    onClick: PropTypes.func.isRequired,
    label: PropTypes.node.isRequired,
  }).isRequired,
  data: PropTypes.object,
  fetching: PropTypes.bool.isRequired,
  title: PropTypes.node.isRequired,
  onDataEditClick: PropTypes.func.isRequired,
  onDataDeleteClick: PropTypes.func.isRequired,
};
