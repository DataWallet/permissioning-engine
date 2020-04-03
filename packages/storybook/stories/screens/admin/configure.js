import React, {useState} from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
import Content from '@datawallet/ui/components/dashboard/content';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Configure from '@datawallet/ui/screens/admin/configure';
import SectionForm from '@datawallet/ui/screens/admin/configure/section-form';
import CategoryForm from '@datawallet/ui/screens/admin/configure/create-category';
import UseCaseForm from '@datawallet/ui/screens/admin/configure/create-use-case';
import DataObjectForm from '@datawallet/ui/screens/admin/configure/create-data-object';
import DataBox from '@datawallet/ui/screens/admin/configure/data-box';
import theme from '../../../utils/theme';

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
      title={name}
      description={description}
      onSubmit={action('onSubmit')}
      onInputChange={e =>
        e.target.name === 'title'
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
      title={name}
      onSubmit={action('onSubmit')}
      onMessageChange={action('onMessageChange')}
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
      onSubmit={action('onSubmitu')}
      title="How we use your data"
      description={description}
    />
  );
};

storiesOf('Screens/Admin/Configure', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/']}))
  .add('Configure - Default', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <Configure
            configBoxId={1}
            data={{
              '1': {title: 'bla', description: 'blo'},
              '2': {title: 'bla', description: 'blo'},
            }}
            fetching={false}
            dataDisplayOrder={['1', '2']}
            onDataDragEnd={action('end')}
            dataKey="useCaseCategories"
            dataComponent={props => (
              <DataBox
                id="storybook-id-1"
                deleteConfirmationText="Are you sure you want to delete this use case?"
                {...props}
              />
            )}
            onSectionEditClick={action('asd')}
            onDataEditClick={action('edit')}
            onDataDeleteClick={action('delete')}
            sectionTitle="How we use your data"
            sectionDescription="Some desc"
            translationId="use-case-category"
            addBtnConfig={{
              title: 'New category',
              onClick: action('addBtnConfig:onClick'),
            }}
            tipText="Categories help organise your data permissions into recognisable groups for your users."
          />
        </Content>
      </Container>
    );
  })
  .add('Configure - Create category', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <CategoryFormStory />
        </Content>
      </Container>
    );
  })
  .add('Configure - Create data points group', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <DataObjectForm
          onInputChange={action('onInputChange')}
          onSelectChange={action('onSelectChange')}
          onRequiredChecked={action('onRequiredChecked')}
          resetSelect={action('resetSelect')}
          onSubmit={action('onSubmit')}
        />
      </Container>
    );
  })
  .add('Configure - Edit category', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <CategoryForm
          mode="EDIT"
          title="Marketing and communication"
          description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum"
          onSubmit={action('onSubmit')}
          onInputChange={action('onInputchange')}
        />
      </Container>
    );
  })
  .add('Configure - Edit data points group', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <DataObjectForm
          title="Account Information"
          description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum"
          onInputChange={action('onInputChange')}
          resetSelect={action('resetSelect')}
          onSelectChange={action('onSelectChange')}
          onRequiredChecked={action('onRequiredChecked')}
          onSubmit={action('onSubmit')}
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
  .add('Configure - Create use case', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <UseCaseFormStory />
      </Container>
    );
  });
