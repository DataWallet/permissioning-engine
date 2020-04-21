import React, {useState} from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import DataDropDown from '@datawallet/ui/components/dashboard/data-dropdown';
import revampedTheme from '../../../utils/revamped-theme';

const DataDropdownContainer = ({
  data,
  addBtnTitle,
  noDataFoundText,
  dataTitle,
  dataDescription,
}) => {
  const [search, setSearch] = useState('');
  const [d, setD] = useState(data);
  return (
    <Container boxBackground="white" theme={revampedTheme}>
      <DataDropDown
        data={d}
        dataTitle={dataTitle}
        dataDescription={dataDescription}
        addBtnTitle={addBtnTitle}
        searchEnteries={[
          {title: 'Consumer data resellers', id: 4},
          {title: 'Data analytics agencies', id: 5},
          {title: 'Directly from you', id: 6},
          {title: 'Your mobile devices', id: 7},
          {title: 'Your mobile devices', id: 8},
          {title: 'Your mobile devices', id: 9},
          {title: 'Your mobile devices', id: 10},
        ].filter(e => e.title.includes(search))}
        searchValue={search}
        onSearchChange={e => setSearch(e.target.value)}
        onSelect={selection => {
          setD([...d, selection]);
        }}
        onDeleteClick={selection => setD(d.filter(e => e.id !== selection.id))}
        noDataFoundText={noDataFoundText}
      />
    </Container>
  );
};

storiesOf('Components/Dashboard/Data Drop Down', module)
  .addDecorator(StoryRouter({}, {initialEntries: ['/']}))
  .add('Empty', () => (
    <DataDropdownContainer
      addBtnTitle="Add a data source"
      noDataFoundText="No sources match your search"
      dataDescription="
          Map where you source the data for this object. You may use general
          categories or create your own specific sources.
      "
      dataTitle="Data sources"
      data={[]}
    />
  ))
  .add('Data sources - With data', () => (
    <DataDropdownContainer
      data={[
        {id: 1, title: 'Mailing lists'},
        {id: 2, title: 'Directly from you'},
      ]}
      addBtnTitle="Add a data source"
      noDataFoundText="No sources match your search"
      dataDescription="
          Map where you source the data for this object. You may use general
          categories or create your own specific sources.
      "
      dataTitle="Data sources"
    />
  ))
  .add('Data objects - With data', () => (
    <DataDropdownContainer
      data={[
        {id: 1, title: 'Data object 1'},
        {id: 2, title: 'Data object 2'},
      ]}
      addBtnTitle="Add a data object"
      noDataFoundText="No objects match your search"
      dataDescription="
      Reference this data object to specific use cases. If no use case is selected this object will be displayed in the ‘Internal use’ use case automatically.
      "
      dataTitle="Data sources"
    />
  ));
