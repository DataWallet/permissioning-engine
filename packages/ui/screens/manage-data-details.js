import React from 'react';
import {arrayOf, shape, string} from 'prop-types';
import {Heading, Text, Box} from 'grommet';
import {FormattedMessage} from 'react-intl';
import {Link} from 'react-router-dom';

import Content from '../components/permissioning-app/content';
import PermissionContainer from '../components/permissioning-app/permission-container';
import PermissionItem from '../components/permissioning-app/permission-item';

export default function ManageDataDetails({items, title, subtitle}) {
  return (
    <Content>
      <Link to="/data">Go back</Link>
      <FormattedMessage id={title} tagName={Heading} />
      <FormattedMessage id={subtitle} tagName={Text} />
      <Box gap="large">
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
