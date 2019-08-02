import React from 'react';
import PropTypes from 'prop-types';
import {FormNextLink, StatusGood} from 'grommet-icons';
import {Anchor, Button, Box, Image} from 'grommet';
import Content from '../../components/permissioning-app/content';
import PermissionContainer from '../../components/permissioning-app/permission-container';
import FormattedText from '../../components/formatted-text';
import Tag from './tag';

export default function Rewards({
  backgroundImage,
  dataSources,
  description,
  expires,
  title,
  tag,
  readyToUse,
  awarded,
}) {
  return (
    <Content>
      <PermissionContainer
        headerBoxProps={{pad: {vertical: 'none'}}}
        headerRender={() => <Image src={backgroundImage} />}
        render={() => (
          <Box pad={{vertical: 'medium', horizontal: 'large'}}>
            <Box direction="row" justify="between">
              <Box>
                <Tag {...tag} />
              </Box>
              {awarded && (
                <Box>
                  <Button
                    label={
                      <FormattedText
                        id="reward.print"
                        color="primary"
                        size="small"
                        defaultMessage="Print Reward"
                      />
                    }
                  />
                </Box>
              )}
            </Box>
            <Box direction="row" pad={{vertical: 'small'}} justify="between">
              <Box>
                <FormattedText
                  id="reward.title"
                  defaultMessage={title}
                  weight="bold"
                  size="xlarge"
                />
                <FormattedText
                  id="reward.expires"
                  defaultMessage={expires}
                  size="medium"
                  color="dark-3"
                  margin={{top: 'small'}}
                />
                <FormattedText
                  id="reward.description"
                  defaultMessage={description}
                  size="medium"
                  color="dark-3"
                  margin={{top: 'large'}}
                />
              </Box>
            </Box>
            <Box margin={{vertical: 'large'}}>
              <FormattedText
                id="reward-data-req.title"
                defaultMessage="Data sharing requirments"
                weight="bold"
                size="large"
                margin={{bottom: 'small'}}
              />
              <Box
                border={{side: 'horizontal', color: 'light-2'}}
                direction="rows"
                pad={{vertical: 'small'}}
              >
                <Box margin={{right: 'medium'}}>
                  {dataSources &&
                    dataSources.map(source => (
                      <Box direction="row" margin={{vertical: 'small'}}>
                        {!awarded && readyToUse && (
                          <Box margin={{right: 'small'}}>
                            {source.readyToUse && (
                              <StatusGood size="16px" color="primary" />
                            )}
                          </Box>
                        )}
                        <Box margin={{right: 'small'}}>
                          <FormattedText
                            id="reward-data-req.source"
                            defaultMessage={source.name}
                            weight="bold"
                            size="medium"
                          />
                        </Box>
                        <Box>{source.data.join(', ')}</Box>
                      </Box>
                    ))}
                </Box>
              </Box>
              <Box direction="row" justify="between" pad={{top: 'large'}}>
                <Box justify="end">
                  <Anchor label="Terms and Conditions" color="primary" />
                </Box>
                {!awarded && (
                  <Box
                    direction="row"
                    background={readyToUse ? 'light-1' : 'primary'}
                    border={{
                      color: 'primary',
                      style: readyToUse ? 'solid' : 'none',
                      size: 'small',
                    }}
                    height={readyToUse ? '3.5em' : '4em'}
                    width={readyToUse ? '14em' : '10em'}
                    round="small"
                    align="center"
                    justify={readyToUse ? 'between' : 'center'}
                  >
                    <Button
                      label={
                        <FormattedText
                          id="reward.get-reward"
                          defaultMessage={
                            readyToUse ? 'Use reward' : 'Get Reward'
                          }
                          weight="bold"
                          color={readyToUse ? 'primary' : 'light-1'}
                        />
                      }
                    />
                    {readyToUse && (
                      <Box pad={{right: 'small'}}>
                        {' '}
                        <FormNextLink color="primary" />
                      </Box>
                    )}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}

Rewards.defaultProps = {
  readyToUse: false,
  awarded: false,
};

Rewards.propTypes = {
  dataSources: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      data: PropTypes.arrayOf(PropTypes.string),
    }),
  ).isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  expires: PropTypes.string.isRequired,
  tag: PropTypes.shape({
    text: PropTypes.string.isRequired,
    width: PropTypes.string,
    icon: PropTypes.node,
    color: PropTypes.string,
    bgColor: PropTypes.string,
  }).isRequired,
  readyToUse: PropTypes.bool,
  awarded: PropTypes.bool,
  backgroundImage: PropTypes.node.isRequired,
};
