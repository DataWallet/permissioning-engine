import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {Box, ThemeContext} from 'grommet';
import RoundedBox from '../components/rounded-box';
import DataRow from '../components/permissioning-app/data-row';
import PermissionSvg from '../svg/permission.svg';

import Content from '../components/permissioning-app/content';
import FormattedText from '../components/formatted-text';

export default function ManageData({
  additionalItems,
  useCaseCategories,
  companyName,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
        render={() => (
          <Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              align="center"
              gap="small"
              border={{side: 'bottom', color: 'light-6'}}
            >
              <Box width="65px" height="65px" color="primary">
                <PermissionSvg color={globalTheme.colors.primary} />
              </Box>
              <FormattedText
                id="manage-data.title"
                defaultMessage="Personalization & control"
                size="xxlarge"
                weight={500}
              />
              <FormattedText
                id="manage-data.subtitle"
                defaultMessage="Control how your data is used across the {companyName} company to power our services and other stuff that we do and all that."
                values={{companyName}}
                size="large"
                color="dark-2"
                textAlign="center"
              />
            </Box>
            <Box>
              {additionalItems}
              {useCaseCategories.map(({id, name, description}, i) => (
                <DataRow
                  key={id}
                  name={name}
                  description={description}
                  id={id}
                  linkURL={`/permissions/${id}/optional`}
                  isLast={i === useCaseCategories.length - 1}
                />
              ))}
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}

ManageData.defaultProps = {
  additionalItems: [],
};

ManageData.propTypes = {
  additionalItems: PropTypes.arrayOf(PropTypes.element),
  useCaseCategories: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      description: PropTypes.string,
      id: PropTypes.string,
    }),
  ).isRequired,
  companyName: PropTypes.string.isRequired,
};
