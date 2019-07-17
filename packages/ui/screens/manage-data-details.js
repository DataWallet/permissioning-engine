import React from 'react';
import styled from 'styled-components';
import {arrayOf, shape, string} from 'prop-types';
import {Text, Box} from 'grommet';
import {LinkPrevious} from 'grommet-icons';
import {FormattedMessage} from 'react-intl';
import {Link} from 'react-router-dom';

import Content from '../components/permissioning-app/content';
import PermissionContainer from '../components/permissioning-app/permission-container';
import PermissionItem from '../components/permissioning-app/permission-item';

const BackBox = styled.div`
  position: absolute;
  top: 0;
  left: -42px;
`;

export default function ManageDataDetails({items, title, subtitle}) {
  return (
    <Content>
      <BackBox>
        <Link to="/data">
          <Box
            background="light-1"
            round="large"
            pad={{horizontal: 'small', vertical: 'small'}}
          >
            <LinkPrevious size="medium" color="dark-1" />
          </Box>
        </Link>
      </BackBox>
      <Box pad={{horizontal: 'large', bottom: '50px'}} gap="medium">
        <FormattedMessage id={title}>
          {text => (
            <Text size="38px">
              <strong>{text}</strong>
            </Text>
          )}
        </FormattedMessage>
        <FormattedMessage id={subtitle}>
          {text => <Text size="21px">{text}</Text>}
        </FormattedMessage>
      </Box>
      <Box gap="medium">
        {items.map(item => (
          <PermissionContainer
            render={() => (
              <PermissionItem
                key={item.name}
                name={item.name}
                shortDescription={item.shortDescription}
                description={item.description}
                data={item.data}
                selected
                handleToggleChange={item.handleToggleChange}
              />
            )}
          />
        ))}
      </Box>
    </Content>
  );
}

ManageDataDetails.propTypes = {
  title: string.isRequired,
  subtitle: string.isRequired,
  items: arrayOf(shape(PermissionItem.propTypes)).isRequired,
};
