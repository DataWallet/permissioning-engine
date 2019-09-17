import React from 'react';
import {Box, Text} from 'grommet';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import Button from '@datawallet/ui/components/button';
import {storiesOf} from '@storybook/react';
import theme from '../../utils/theme';

storiesOf('Components/Button', module).add('All buttons', () => (
  <Container boxBackground="light-1" theme={theme}>
    <Box width="medium" gap="medium" pad="medium">
      <Button
        onClick={action('some action')}
        primary
        label={<Text color="light-1"> Primary</Text>}
      />
      <Button
        primary
        outline
        label={<Text color="primary"> Primary outline</Text>}
      />
      <Button
        disabled
        primary
        label={<Text color="light-1"> Disabled Primary</Text>}
      />
      <Button
        disabled
        primary
        outline
        label={<Text color="primary"> Disabled Primary outline</Text>}
      />
      <Button label={<Text color="dark-2"> Default</Text>} />
      <Button outline label={<Text color="dark-2"> Default outline</Text>} />
      <Button
        disabled
        label={<Text color="dark-2"> Disabled Secondary</Text>}
      />
      <Button
        disabled
        outline
        label={<Text color="dark-2"> Disabled outline</Text>}
      />
    </Box>
  </Container>
));
