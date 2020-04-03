import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {THIRD_PARTY_TYPES} from '@datawallet/constants/ccpa';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';
import Content from '../../components/permissioning-app/content';
import CrossedText from '../../components/crossed-text';
import CheckBox from '../../components/check-box';

export default function DataPointGroupDetail({useCases, dataPointGroup}) {
  const shares = (dataPointGroup.businessCategories || [])
    .filter(x => (x.usages || []).includes(THIRD_PARTY_TYPES.SHARES))
    .map(x => x.name);
  const buyers = (dataPointGroup.businessCategories || [])
    .filter(x => (x.usages || []).includes(THIRD_PARTY_TYPES.BUYERS))
    .map(x => x.name);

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
              <Text size="xxlarge" weight={500}>
                {dataPointGroup.name}
              </Text>
              <Text color="dark-2" textAlign="center" size="large">
                {dataPointGroup.description}
              </Text>
            </Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              gap="small"
              border={{side: 'bottom', color: 'light-6'}}
            >
              {useCases.length === 0 ? (
                <FormattedText
                  id="dpg-details.data-used"
                  defaultMessage="There are no use cases attached to this data object."
                  size="large"
                  color="dark-2"
                />
              ) : (
                <FormattedText
                  id="dpg-details.data-used"
                  defaultMessage="How we use your data"
                  size="large"
                  color="dark-2"
                />
              )}
              {useCases
                .sort((a, b) => b.optedIn - a.optedIn)
                .map(uc => (
                  <Box
                    direction="row"
                    gap="small"
                    align="center"
                    justify="start"
                  >
                    <CheckBox
                      checked={uc.optedIn}
                      size="2em"
                      color="primary"
                      readOnly
                    />
                    <Box>
                      {uc.optedIn ? (
                        <Text weight={500} size="large">
                          {uc.name}
                        </Text>
                      ) : (
                        <CrossedText
                          weight={500}
                          size="large"
                          color="dark-disabled"
                        >
                          {uc.name}
                        </CrossedText>
                      )}
                    </Box>
                  </Box>
                ))}
            </Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              gap="small"
              border={{side: 'bottom', color: 'light-6'}}
            >
              {(dataPointGroup.dataSources || []).length === 0 ? (
                <FormattedText
                  id="dpg-details.data-used"
                  defaultMessage="There are no data sources attached to this data object."
                  size="large"
                  color="dark-2"
                />
              ) : (
                <FormattedText
                  id="dpg-details.data-source"
                  defaultMessage="Where we source your data"
                  size="large"
                  color="dark-2"
                />
              )}
              {(dataPointGroup.dataSources || []).map(ds => (
                <Box key={ds.id} direction="row" gap="xsmall">
                  <Text weight={500} size="large">
                    {ds.name}
                  </Text>
                </Box>
              ))}
            </Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              gap="small"
              border={{side: 'bottom', color: 'light-6'}}
            >
              {shares.length === 0 ? (
                <FormattedText
                  id="dpg-details.no-data-shares"
                  defaultMessage="We do not share your data with anyone."
                  size="large"
                  color="dark-2"
                />
              ) : (
                <FormattedText
                  id="dpg-details.data-shares"
                  defaultMessage="Who we share this data with"
                  size="large"
                  color="dark-2"
                />
              )}
              {shares.map(name => (
                <Box key={name} direction="row" gap="xsmall">
                  <Text weight={500} size="large">
                    {name}
                  </Text>
                </Box>
              ))}
            </Box>
            <Box pad={{horizontal: 'large', vertical: 'large'}} gap="small">
              {buyers.length === 0 ? (
                <FormattedText
                  id="dpg-details.no-data-sold"
                  defaultMessage="We do not sell your data to anyone."
                  size="large"
                  color="dark-2"
                />
              ) : (
                <FormattedText
                  id="dpg-details.data-shared"
                  defaultMessage="Who we sell this data to"
                  size="large"
                  color="dark-2"
                />
              )}
              {buyers.map(name => (
                <Box key={name} direction="row" gap="xsmall">
                  <Text weight={500} size="large">
                    {name}
                  </Text>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}
DataPointGroupDetail.propTypes = {
  useCases: PropTypes.arrayOf(
    PropTypes.shape({optedIn: PropTypes.bool, name: PropTypes.string}),
  ).isRequired,
  dataPointGroup: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    selected: PropTypes.bool.isRequired,
    buyers: PropTypes.arrayOf(PropTypes.string),
    shares: PropTypes.arrayOf(PropTypes.string),
    dataSources: PropTypes.arrayOf(
      PropTypes.shape({id: PropTypes.string, name: PropTypes.string}),
    ),
    businessCategories: PropTypes.arrayOf(
      PropTypes.shape({
        usages: PropTypes.arrayOf(
          PropTypes.oneOf([THIRD_PARTY_TYPES.SHARES, THIRD_PARTY_TYPES.BUYERS]),
        ),
      }),
    ),
  }).isRequired,
};
