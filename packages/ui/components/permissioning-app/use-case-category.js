import React from 'react';
import {Link} from 'react-router-dom';
import {Box, Text} from 'grommet';
import {FormNext} from 'grommet-icons';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const TextBox = styled(Box)`
  max-width: 70%;
`;

const PlainLink = styled(Link)`
  text-decoration: none;
`;
const UseCaseCategoryBox = styled(Box)`
  animation: 0.2s all;
  &:hover {
    background-color: ${props => props.theme.global.colors['light-2']};
  }
  &:last-child {
    border: none;
    border-bottom-right-radius: ${({isLast}) => (isLast ? '22px' : 0)};
    border-bottom-left-radius: ${({isLast}) => (isLast ? '22px' : 0)};
  }
  cursor: pointer;
`;

const UseCaseCategory = ({name, description, id, isLast}) => {
  return (
    <PlainLink to={`/data/${id}`}>
      <UseCaseCategoryBox
        pad={{horizontal: 'large', vertical: 'medium'}}
        flex={{grow: 1}}
        direction="row"
        border={{side: 'bottom', color: 'light-2'}}
        background="light-3"
        justify="between"
        align="start"
        isLast={isLast}
      >
        <Box flex="grow">
          <TextBox margin={{vertical: 'small'}}>
            <Text size="large" weight={500}>
              {name}
            </Text>
          </TextBox>
          <TextBox>
            <Text color="dark-2">{description}</Text>
          </TextBox>
        </Box>
        <Box pad={{top: 'small'}} flex={{shrink: 0}}>
          <FormNext color="primary" />
        </Box>
      </UseCaseCategoryBox>
    </PlainLink>
  );
};

UseCaseCategory.defaultProps = {
  isLast: false,
};

UseCaseCategory.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  isLast: PropTypes.bool,
};

export default UseCaseCategory;
