import {storiesOf} from '@storybook/react';

import trello, {DangAlreadyInUse} from './trello';

storiesOf('Screens/Admin/Integrations/Data Requests/Providers', module)
  .add('Trello', trello)
  .add('Trello - Unavailable', DangAlreadyInUse);
