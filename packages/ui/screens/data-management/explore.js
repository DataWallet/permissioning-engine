import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {Box, ThemeContext} from 'grommet';
import ExploreSvg from '../../svg/explore.svg';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Content from '../../components/permissioning-app/content';
import DataRow from '../../components/permissioning-app/data-row';

export default function Explore({companyName, dataPointGroups}) {
  const {global: globalTheme} = useContext(ThemeContext);
  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
        render={() => (
          <Box>
            <Box
              gap="small"
              pad={{horizontal: 'large', vertical: 'large'}}
              align="center"
              border={{side: 'bottom', color: 'light-6'}}
            >
              <Box width="65px" height="65px" color="primary">
                <ExploreSvg color={globalTheme.colors.primary} />
              </Box>
              <FormattedText
                id="explore.title"
                defaultMessage="Explore your data"
                size="xxlarge"
                weight={500}
              />
              <FormattedText
                id="explore.subtitle"
                defaultMessage="Control how your data is used across the {companyName} company to power our services and other stuff that we do and all that."
                size="large"
                values={{companyName}}
                color="dark-2"
                textAlign="center"
              />
            </Box>
            <Box>
              {dataPointGroups.length === 0 && (
                <Box pad={{vertical: 'large', horizontal: 'large'}}>
                  <FormattedText
                    id="explore.no-data"
                    defaultMessage="There are no data objects."
                    size="large"
                    color="dark-2"
                  />
                </Box>
              )}
              {(dataPointGroups || []).map((dpg, i) => (
                <DataRow
                  key={dpg.id}
                  linkURL={`/data/explore/${dpg.id}`}
                  isLast={i === dataPointGroups.length - 1}
                  {...dpg}
                />
              ))}
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}

Explore.defaultProps = {
  companyName: '',
};

Explore.propTypes = {
  companyName: PropTypes.string,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    }),
  ).isRequired,
};
