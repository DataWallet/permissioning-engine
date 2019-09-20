import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {AddCircle} from 'grommet-icons';
import {Box, Text} from 'grommet';
import Button from '../../../components/button';
import FormattedText from '../../../components/formatted-text';
import DataBox from './data-box';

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
  addBtnConfig,
  data,
  description,
  title,
  tipText,
  onDataEditClick,
  onDataDeleteClick,
  onSectionEditClick,
}) {
  const handleDataEdit = dataItem => {
    return onDataEditClick({...dataItem});
  };

  const handleAddBtnClick = () => {
    return addBtnConfig.onClick();
  };

  return (
    <Box>
      <Box margin={{bottom: 'large'}} pad={{horizontal: 'large', top: 'small'}}>
        <Box direction="row" justify="between">
          {title}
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
      {data &&
        data.map(({id, name, title: heading, description: desc}) => (
          <DataBox
            id={id}
            title={heading || name}
            description={desc}
            onEditClick={() => handleDataEdit({id, heading, description: desc})}
            onDeleteClick={() => onDataDeleteClick({id})}
          />
        ))}
    </Box>
  );
}
ConfigurationBox.defaultProps = {
  data: null,
};
ConfigurationBox.propTypes = {
  onSectionEditClick: PropTypes.func.isRequired,
  addBtnConfig: PropTypes.shape({
    onClick: PropTypes.func.isRequired,
    label: PropTypes.node.isRequired,
  }).isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    }),
  ),
  description: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  tipText: PropTypes.string.isRequired,
  onDataEditClick: PropTypes.func.isRequired,
  onDataDeleteClick: PropTypes.func.isRequired,
};
