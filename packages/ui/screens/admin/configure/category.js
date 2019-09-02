import React from 'react';
import PropTypes from 'prop-types';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import ConfigurationBox from './config-box';

export default function Category({useCases}) {
  return (
    <Content>
      <RoundedBox
        contentBoxStyle={{width: 'large', pad: {top: 'large'}}}
        render={() => (
          <ConfigurationBox
            data={useCases}
            sectionEditOnClick={() => {}}
            addBtnConfig={{
              label: (
                <FormattedText
                  id="admin-configure-category.addBtn"
                  defaultMessage="New use case"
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
                defaultMessage="Add use cases to give your users fine grained control over their data within your organisation."
                color="dark-2"
                weight={400}
              />
            }
            title={
              <FormattedText
                id="category.title"
                defaultMessage="Location Services"
                weight={500}
                size="xxlarge"
                margin={{bottom: 'small'}}
              />
            }
            description="We use data to ensure your safety with a number of remote services, including emergency and law enforcement services."
          />
        )}
      />
    </Content>
  );
}

Category.defaultProps = {
  useCases: null,
};

Category.propTypes = {
  useCases: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    }),
  ),
};
