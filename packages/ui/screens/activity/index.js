import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import {Box, Text, ThemeContext} from 'grommet';
import KnowledgeSvg from '../../svg/knowledge.svg';
import TapSvg from '../../svg/tap.svg';
import PermissionSvg from '../../svg/permission.svg';
import RoundedBox from '../../components/rounded-box';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';
import ActivityRecord from './record';

const StyledLink = styled(Link)`
  transition: all 0.2s;
  &:hover {
    span {
      transition: all 0.2s;
      color: ${props => props.theme.global.colors['dark-1']};
    }
  }
`;

export default function Activity({companyName, email, activities}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const activityStatusMessageMap = ({status, action}) => {
    if (status === 'Resumed' || status === 'Paused') {
      return {
        icon: <PermissionSvg color={globalTheme.colors.primary} />,
        message: status,
      };
    }
    return {
      message: `Requesting permission to ${action} data`,
    };
  };
  return (
    <Content>
      <RoundedBox
        contentBoxStyle={{width: 'xlarge'}}
        render={() => (
          <Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              border={{side: 'bottom', color: 'light-6'}}
              align="center"
              gap="small"
            >
              <Box gap="small" direction="row">
                <FormattedText
                  id="home.title"
                  defaultMessage="Hello"
                  size="xxlarge"
                  weight="bold"
                />
                <Text size="xxlarge" weight="bold">
                  {email}!
                </Text>
              </Box>
              <Box gap="small" direction="row">
                <FormattedText
                  id="home.title"
                  defaultMessage="Welcome to your "
                  size="xxlarge"
                  weight="bold"
                />
                <Text size="xxlarge" weight="bold">
                  {companyName} Datawallet
                </Text>
              </Box>
            </Box>
            <Box
              pad={{vertical: 'medium'}}
              justify="center"
              direction="row"
              gap="large"
            >
              <Box direction="row" align="center">
                <Box width="30px" height="30px">
                  <KnowledgeSvg color={globalTheme.colors.primary} />
                </Box>
                <StyledLink to="/learn">
                  <FormattedText
                    id="landing.learn-more"
                    defaultMessage="Learn about your data rights"
                    color="dark-2"
                  />
                </StyledLink>
              </Box>
              <Box direction="row" align="center">
                <Box width="30px" height="30px" color="primary">
                  <TapSvg color={globalTheme.colors.primary} />
                </Box>
                <StyledLink to="/contact">
                  <FormattedText
                    id="landing.contact"
                    defaultMessage="Get in touch with us"
                    color="dark-2"
                  />
                </StyledLink>
              </Box>
            </Box>
          </Box>
        )}
      />
      <Box>
        <RoundedBox
          contentBoxStyle={{width: 'xlarge'}}
          render={() => (
            <Box pad={{horizontal: 'large', vertical: 'large'}} gap="small">
              <FormattedText
                id="home.activities"
                defaultMessage="Recent activity"
                size="large"
                weight={500}
              />
            </Box>
          )}
        />

        {activities &&
          activities.map((activity, i) => {
            const activityMap = activityStatusMessageMap({
              status: activity.status,
              action: activity.action,
            });
            return (
              <RoundedBox
                contentBoxStyle={{width: 'xlarge'}}
                render={() => (
                  <Box
                    pad={{horizontal: 'large', vertical: 'large'}}
                    gap="medium"
                  >
                    <ActivityRecord
                      key={activity.id}
                      isLast={i === activities.length - 1}
                      message={activityMap.message}
                      icon={activityMap.icon}
                      {...activity}
                    />
                  </Box>
                )}
              />
            );
          })}
      </Box>
    </Content>
  );
}

Activity.defaultProps = {
  activities: [],
};

Activity.propTypes = {
  activities: PropTypes.arrayOf(PropTypes.shape(ActivityRecord.propTypes)),
  email: PropTypes.string.isRequired,
  companyName: PropTypes.string.isRequired,
};
