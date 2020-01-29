/* eslint-disable react/prop-types */
import React, {useState, useEffect} from 'react';
import {withRouter} from 'react-router';
import PropTypes from 'prop-types';
import capitalize from 'lodash/capitalize';
import lowerCase from 'lodash/lowerCase';
import {Box, Button, Tabs, Tab, Text, Markdown} from 'grommet';
import styled from 'styled-components';
import Item from './item';
import ConfirmModal from '../../modals/confirm';
import FormattedText from '../formatted-text';

const tabs = ['optional', 'core-services'];

const CustomTab = styled(Tab).attrs(({active}) => ({
  color: active ? 'primary' : 'dark-2',
}))`
  padding: 24px 15px 24px 36px;
  &:hover {
    color: ${props => props.theme.global.colors.primary};
  }
  transition: 0.2s all;
`;

const TabContent = ({
  activeIndex,
  filteredItems,
  itemModal,
  items,
  onToggle,
  setItemModal,
  tabName,
  tabOrItemId,
}) => (
  <Box width="xlarge">
    <Box border={{side: 'top', color: 'light-2'}}>
      {tabs[activeIndex] === 'core-services' && (
        <Box
          background="primary"
          pad={{vertical: 'large', horizontal: 'large'}}
          gap="small"
        >
          <FormattedText
            id="use-cases.required"
            defaultMessage="This data use is required to operate core services."
            color="light-1"
          />
          <Button
            plain
            label={
              <FormattedText
                id="use-cases.learn-more-btn"
                defaultMessage="Learn more"
                color="light-1"
                weight={400}
              />
            }
          />
        </Box>
      )}
      <Box>
        {filteredItems.length === 0 && (
          <Box pad={{vertical: 'large', horizontal: 'large'}}>
            <FormattedText
              size="large"
              id="use-cases-tabs.no-use-cases"
              defaultMessage="There are no {tab} use cases in this category."
              values={{tab: lowerCase(tabName)}}
            />
          </Box>
        )}
        {filteredItems.map((item, i) => (
          <Item
            dataPointGroups={item.dataPointGroups}
            description={item.longDescription}
            fetching={item.fetching}
            handleToggleChange={() =>
              item.optedIn ? onToggle(item) : setItemModal(item)
            }
            highlighted={tabOrItemId === item.publicId}
            isLast={i === items.length - 1}
            isToggleable={item.isToggleable}
            name={item.name}
            optedIn={item.optedIn}
            required={item.requiredMessage}
            shortDescription={item.shortDescription}
            txDetailsParams={item.txDetailsParams}
            warning={item.warningMessage}
          />
        ))}
      </Box>
      {itemModal && (
        <ConfirmModal
          confirmText="Opt-in"
          cancelText="Nevermind"
          onDismiss={() => setItemModal(null)}
          onConfirm={() => {
            onToggle(itemModal);
            setItemModal(null);
          }}
          renderHeader={() => (
            <FormattedText
              size="xlarge"
              weight={500}
              margin={{bottom: 'small'}}
              id="member-removal-modal-header"
              defaultMessage="Important information"
            />
          )}
          renderBody={() => (
            <FormattedText
              id="member-removal-modal-body"
              defaultMessage={`You're about to **allow** us to use your data for ${itemModal.name}`}
              as={Markdown}
            />
          )}
        />
      )}
    </Box>
  </Box>
);

function ItemsTabs({
  items,
  onToggle,
  match: {
    params: {tabOrItemId},
  },
  history,
  categoryId,
}) {
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [showTabBar, setShowTabBar] = useState(false);

  let locationIndex = tabs.findIndex(tab => tab === tabOrItemId);
  if (tabOrItemId && locationIndex === -1) {
    const highlightedItem = items.find(x => x.publicId === tabOrItemId);
    if (highlightedItem) {
      locationIndex = highlightedItem.requiredMessage ? 1 : 0;
    }
  }

  useEffect(() => {
    setActiveIndex(locationIndex < 0 ? 0 : locationIndex);
  }, [locationIndex]);
  useEffect(() => {
    const requiredItems = items.filter(uc => uc.requiredMessage);
    const optionalItems = items.filter(uc => !uc.requiredMessage);
    setShowTabBar(requiredItems.length > 0 && optionalItems.length > 0);
    setFilteredItems(
      tabs[activeIndex] === 'core-services' ? requiredItems : optionalItems,
    );
  }, [items, activeIndex, setFilteredItems, setShowTabBar]);
  const onActive = i => {
    setActiveIndex(i);
    history.push(`/permissions/${categoryId}/${tabs[i]}`);
  };
  const [itemModal, setItemModal] = useState(null);

  const contentProps = {
    activeIndex,
    filteredItems,
    itemModal,
    items,
    onToggle,
    setItemModal,
    tabOrItemId,
  };

  if (!showTabBar) {
    return <TabContent {...contentProps} />;
  }

  return (
    <Tabs onActive={onActive} activeIndex={activeIndex} justify="start">
      {tabs.map(title => {
        const tabName = capitalize(title.split('-').join(' '));
        return (
          <CustomTab
            key={title}
            plain
            title={
              <Text weight={500} size="large">
                {tabName}
              </Text>
            }
          >
            <TabContent {...contentProps} tabName={tabName} />
          </CustomTab>
        );
      })}
    </Tabs>
  );
}

ItemsTabs.defaultProps = {
  items: [],
};

ItemsTabs.propTypes = {
  onToggle: PropTypes.func.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape(Item.propTypes, 'handleToggleChange'),
  ),
};

export default withRouter(ItemsTabs);
