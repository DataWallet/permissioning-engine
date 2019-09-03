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
  z-index: 50;
`;
const BgContainerBox = styled(Box)`
  position: relative;
`;
const TextBox = styled(Box)`
  z-index: 100;
`;

export default function ConfigurationBox({
  addBtnConfig,
  data,
  description,
  sectionEditOnClick,
  title,
  tipText,
}) {
  return (
    <Box>
      <Box margin={{bottom: 'large'}} pad={{horizontal: 'large', top: 'large'}}>
        <Box direction="row" justify="between">
          {title}
          <EditBtn
            outline
            onClick={sectionEditOnClick}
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
        <TextBox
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
          <Box width="15em">
            <Button
              primary
              onClick={addBtnConfig.onClick}
              icon={<AddCircle color="light-1" />}
              reverseIcon
              label={addBtnConfig.label}
            />
          </Box>
        </TextBox>
      </BgContainerBox>
      {data &&
        data.map(({name, description: desc}) => (
          <DataBox name={name} description={desc} />
        ))}
    </Box>
  );
}
ConfigurationBox.defaultProps = {
  data: null,
};
ConfigurationBox.propTypes = {
  addBtnConfig: PropTypes.shape({
    onClick: PropTypes.func.isRequired,
    label: PropTypes.node.isRequired,
  }).isRequired,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    }),
  ),
  description: PropTypes.string.isRequired,
  sectionEditOnClick: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  tipText: PropTypes.string.isRequired,
};
