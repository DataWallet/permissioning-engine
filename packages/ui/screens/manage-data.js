import React from 'react';
import {Box, Heading, Text} from 'grommet';
import {FormattedMessage} from 'react-intl';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import PermissionContainer from '../components/permissioning-app/permission-container';
import PermissionCategory from '../components/permissioning-app/permission-category';
import theme from '@datawallet/ui/theme/dark';

import Content from '../components/permissioning-app/content';


export default function ManageData() {
  return (
    <Content>
      <Box margin={{vertical: "large"}}>
      <Box pad={{horizontal: "medium"}} margin={{bottom: "xlarge"}}>
        <FormattedMessage
          id="manage-data.title"
          defaultMessage="How we use your data"
        >
            j{txt => <Text margin={{bottom: "medium"}} size="2.85em" weight="bold">{txt}</Text>}
        </FormattedMessage>
          <FormattedMessage
            id="manage-data.subtitle"
            defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
          >
            
            {txt => <Text size="large">{txt}</Text>}
          </FormattedMessage>
      </Box>
      <PermissionContainer render={() => (
        <>
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." />
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." />
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." />
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." border={{style: "hidden"}} />
        </>
      )}/>
    </Box>

      <Box margin={{vertical: "large"}}>
      <Box pad={{horizontal: "medium"}} margin={{bottom: "xlarge"}}>
        <FormattedMessage
          id="manage-data.title"
          defaultMessage="How we use your data"
        >{txt => <Text margin={{bottom: "medium"}} size="2.85em" weight="bold">{txt}</Text>}</FormattedMessage>
          <FormattedMessage
            id="manage-data.subtitle"
            defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
          >
            
            {txt => <Text size="large">{txt}</Text>}
          </FormattedMessage>
      </Box>
      <PermissionContainer render={() => (
        <>
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." />
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." />
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." />
          <PermissionCategory name="Marketing and communications" description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum." border={{style: "hidden"}} />
        </>
      )}/>
    </Box>
    </Content>
  );
}
