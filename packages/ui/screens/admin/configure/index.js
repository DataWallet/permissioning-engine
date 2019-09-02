import React from 'react';
import PropTypes from 'prop-types';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import ConfigurationBox from './config-box';

export default function Configure({
  categorySectionDescription,
  dataPointsGroupSectionDescription,
  useCaseCategories,
  dataPointsGroup,
}) {
  return (
    <Content>
      <RoundedBox
        contentBoxStyle={{width: 'large', pad: {top: 'large'}}}
        render={() => (
          <ConfigurationBox
            data={useCaseCategories}
            sectionEditOnClick={() => {}}
            addBtnConfig={{
              label: (
                <FormattedText
                  id="admin-configure-category.addBtn"
                  defaultMessage="New category"
                  color="light-1"
                  weight={500}
                  size="large"
                />
              ),
              onClick: () => {},
            }}
            tipText={
              <FormattedText
                id="admin-configure-category.tip-text"
                defaultMessage="Categories help organise your data permissions into recognisable groups for your users."
                color="dark-2"
                weight={400}
              />
            }
            title={
              <FormattedText
                id="admin-configure-category.title"
                defaultMessage="How we use your data"
                weight={500}
                size="xxlarge"
                margin={{bottom: 'small'}}
              />
            }
            description={categorySectionDescription}
          />
        )}
      />
      <RoundedBox
        contentBoxStyle={{width: 'large', pad: {top: 'large'}}}
        render={() => (
          <ConfigurationBox
            sectionEditOnClick={() => {}}
            data={dataPointsGroup}
            addBtnConfig={{
              label: (
                <FormattedText
                  id="admin-configure-category.addBtn"
                  defaultMessage="New data object"
                  color="light-1"
                  weight={500}
                  size="large"
                />
              ),
              onClick: () => {},
            }}
            tipText={
              <FormattedText
                id="admin-configure-category.tip-text"
                defaultMessage="Data objects are something maybe but you would put a database in a fish bowl."
                color="dark-2"
                weight={400}
              />
            }
            title={
              <FormattedText
                id="admin-configure-category.title"
                defaultMessage="Your data"
                weight={500}
                size="xxlarge"
                margin={{bottom: 'small'}}
              />
            }
            description={dataPointsGroupSectionDescription}
          />
        )}
      />
    </Content>
  );
}
Configure.defaultProps = {
  dataPointsGroup: null,
  useCaseCategories: null,
};

Configure.propTypes = {
  categorySectionDescription: PropTypes.string.isRequired,
  dataPointsGroupSectionDescription: PropTypes.string.isRequired,
  useCaseCategories: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    }),
  ),
  dataPointsGroup: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    }),
  ),
};
