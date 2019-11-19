import React from 'react';
import {Link} from 'react-router-dom';
import {Box, Text} from 'grommet';
import {FormNext} from 'grommet-icons';
import PropTypes from 'prop-types';
import styled from 'styled-components';

const TextBox = styled(Box)`
  max-width: 90%;
`;

const PlainLink = styled(Link)`
  text-decoration: none;
`;
const UseCaseCategoryBox = styled(Box)`
  transition: 0.2s all;
  border-bottom: ${({isLast, theme}) =>
    isLast ? 'none' : `1px solid ${theme.global.colors['light-6']}}`};
  &:hover {
    background: ${({theme}) => theme.global.colors['light-3']};
  }
  &:last-child {
    border-bottom-right-radius: ${({isLast}) => (isLast ? '22px' : 0)};
    border-bottom-left-radius: ${({isLast}) => (isLast ? '22px' : 0)};
  }
  cursor: pointer;
`;

const UseCaseCategory = ({name, description, id, isLast}) => {
  return (
    <PlainLink to={`/permissions/${id}`}>
      <UseCaseCategoryBox
        pad={{horizontal: 'large', vertical: 'large'}}
        flex={{grow: 1}}
        direction="row"
        border={{side: 'bottom', color: 'light-6'}}
        justify="between"
        align="start"
        isLast={isLast}
      >
        <Box gap="small">
          <TextBox>
            <Text size="large" weight={500}>
              {name}
            </Text>
          </TextBox>
          <TextBox>
            <Text color="dark-2">{description}</Text>
          </TextBox>
        </Box>
        <Box pad={{top: 'small'}}>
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
