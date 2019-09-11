import React, {useState} from 'react';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Configure from '@datawallet/ui/screens/admin/configure';
import SectionForm from '@datawallet/ui/screens/admin/configure/section-form';
import Category from '@datawallet/ui/screens/admin/configure/category';
import CategoryForm from '@datawallet/ui/screens/admin/configure/create-category';
import UseCaseForm from '@datawallet/ui/screens/admin/configure/create-use-case';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import theme from '../../../utils/theme';

const useCases = [
  {
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
];
const useCaseCategories = [
  {
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    name: 'Marketing and communications',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
];
const dataPointsGroup = [
  {
    id: '1',
    name: 'Account Information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    id: '2',
    name: 'Account Information 2',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
  {
    id: '3',
    name: 'Account Information 3',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
  },
];

const CategoryFormStory = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  return (
    <CategoryForm
      name={name}
      description={description}
      onInputChange={e =>
        e.target.name === 'name'
          ? setName(e.target.value)
          : setDescription(e.target.value)
      }
    />
  );
};

const UseCaseFormStory = () => {
  const [name, setName] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [longDescription, setLongDescription] = useState('');
  const [warningMessage, setWarningMessage] = useState('');
  const [requiredMessage, setRequiredMessage] = useState('');
  const [defaultOpt, setDefaultOpt] = useState(false);
  const [selectedDataPointsGroup, setDataPointsGroup] = useState([]);
  const INPUT_NAME_MAP = {
    name: setName,
    shortDescription: setShortDescription,
    longDescription: setLongDescription,
    defaultOpt: setDefaultOpt,
    warningMessage: setWarningMessage,
    requiredMessage: setRequiredMessage,
  };

  return (
    <UseCaseForm
      name={name}
      shortDescription={shortDescription}
      longDescription={longDescription}
      dataPointsGroup={dataPointsGroup}
      onToggleChange={value => setDefaultOpt(value)}
      onSelectChange={values =>
        setDataPointsGroup([
          ...selectedDataPointsGroup,
          values.map(v => v.value),
        ])
      }
      onInputChange={e => INPUT_NAME_MAP[e.target.name](e.target.value)}
      defaultOpt={defaultOpt}
      requiredMessage={requiredMessage}
      warningMessage={warningMessage}
    />
  );
};

const SectionFormStory = () => {
  const [description, setDescription] = useState(
    'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum',
  );

  return (
    <SectionForm
      onInputChange={e => setDescription(e.target.value)}
      name="How we use your data"
      description={description}
    />
  );
};

storiesOf('Screens/Admin/Configure', module)
  .add('Configure - Default', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Configure
          dataPointsGroupSectionDescription="We use your data to improve ACME services and occasionally share data with our partners. Choose how we can use your data with the settings below."
          categorySectionDescription="We use your data to improve ACME services and occasionally share data with our partners. Choose how we can use your data with the settings below."
          useCaseCategories={useCaseCategories}
          dataPointsGroup={dataPointsGroup}
        />
      </Container>
    );
  })
  .add('Configure - Create category', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <CategoryFormStory />
      </Container>
    );
  })
  .add('Configure - Create data points group', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <DataObjectForm />
      </Container>
    );
  })
  .add('Configure - Edit category', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <CategoryForm
          mode="EDIT"
          onSubmit={action('hi')}
          name="Marketing and communication"
          description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum"
        />
      </Container>
    );
  })
  .add('Configure - Edit data points group', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <DataObjectForm
          mode="EDIT"
          name="Account Information"
          description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum"
        />
      </Container>
    );
  })
  .add('Configure - Edit section description', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <SectionFormStory />
      </Container>
    );
  })
  .add('Configure - Category details', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Category useCases={useCases} />
      </Container>
    );
  })
  .add('Configure - Create use case', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <UseCaseFormStory />
      </Container>
    );
  });
