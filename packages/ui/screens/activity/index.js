import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {Link} from 'react-router-dom';
import styled from 'styled-components';
import {Box, Text, ThemeContext} from 'grommet';
import {ACTIONS, STATUSES} from '@datawallet/constants/cosmos';
import {Clear, Edit} from 'grommet-icons';
import KnowledgeSvg from '../../svg/knowledge.svg';
import TapSvg from '../../svg/tap.svg';
import TrashSvg from '../../svg/trash.svg';
import DownloadSvg from '../../svg/download.svg';
import PermissionSvg from '../../svg/permission.svg';
import PausedSvg from '../../svg/paused.svg';
import RoundedBox from '../../components/rounded-box';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';
import ExternalLink from '../../components/external-link';
import ActivityRecord from './record';

const StyledLink = styled(Link)`
  transition: all 0.2s;
  > span,
  &:visited > span {
    color: ${props => props.theme.global.colors['dark-2']};
  }

  &:hover {
    > span,
    &:visited > span {
      transition: all 0.2s;
      color: ${props => props.theme.global.colors['dark-1']};
    }
  }
`;

const StyledExternalLink = StyledLink.withComponent(ExternalLink);

const ACTION_MAP = {
  [ACTIONS.DELETE]: {
    [STATUSES.PENDING]: {
      message: 'You requested your data to be deleted',
      icon: globalTheme => <TrashSvg color={globalTheme.colors['dark-3']} />,
      description:
        'Please allow 45 days for your data to be completely removed.',
    },
    [STATUSES.DELETED]: {
      message: 'Your data was deleted',
      icon: globalTheme => <TrashSvg color={globalTheme.colors.success} />,
      description: 'Access to this data is no longer possible by anyone.',
    },
    [STATUSES.ERROR]: {
      message: 'Your data could not be deleted',
      icon: globalTheme => <TrashSvg color={globalTheme.colors.alert} />,
      description: 'Please contact support to know why.',
    },
  },
  [ACTIONS.DOWNLOAD]: {
    [STATUSES.PENDING]: {
      message: 'You requested a data download',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors['dark-3']} />,
      description: 'Please allow up to 45 days for processing this request.',
    },
    [STATUSES.DOWNLOAD_READY]: {
      message: 'Your data download is ready',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors.success} />,
      description: '',
    },
    [STATUSES.NO_DATA_FOUND]: {
      message: 'Your requested data could not be found',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors.error} />,
      description: 'There are no data found on our records.',
    },
    [STATUSES.ERROR]: {
      message: 'Your data download could not be processed',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors.error} />,
      description: 'Please contact support to know why.',
    },
  },
  [ACTIONS.LOOKUP]: {
    [STATUSES.PENDING]: {
      message: 'You requested a data categories download',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors['dark-3']} />,
      description: 'Please allow up to 45 days for processing this request.',
    },
    [STATUSES.DOWNLOAD_READY]: {
      message: 'Your data categories download is ready',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors.success} />,
      description: '',
    },
    [STATUSES.NO_DATA_FOUND]: {
      message: 'Your requested data could not be found',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors.error} />,
      description: 'There are no data found on our records.',
    },
    [STATUSES.ERROR]: {
      message: 'Your data categories download could not be processed',
      icon: globalTheme => <DownloadSvg color={globalTheme.colors.error} />,
      description: 'Please contact support to know why.',
    },
  },
  [ACTIONS.DO_NOT_SELL]: {
    [STATUSES.PENDING]: {
      message: 'You requested not to sell your data',
      icon: globalTheme => <Clear color={globalTheme.colors['dark-3']} />,
      description: 'Please allow up to 45 days for processing this request.',
    },
    [STATUSES.ACKNOWLEDGED]: {
      message: 'Your data is not being sold anymore',
      icon: globalTheme => <Clear color={globalTheme.colors.success} />,
      description: '',
    },
    [STATUSES.ERROR]: {
      message: 'Something went wrong with your do-not-sell request',
      icon: globalTheme => <Clear color={globalTheme.colors.error} />,
      description: 'Please contact support to know why.',
    },
  },
  [ACTIONS.RECTIFY]: {
    [STATUSES.PENDING]: {
      message: 'You requested a data rectification',
      icon: globalTheme => <Edit color={globalTheme.colors['dark-3']} />,
      description: 'Please allow up to 45 days for processing this request.',
    },
    [STATUSES.ACKNOWLEDGED]: {
      message: 'Your data has been rectified',
      icon: globalTheme => <Edit color={globalTheme.colors.success} />,
      description: '',
    },
    [STATUSES.ERROR]: {
      message: "Your data couldn't be rectified",
      icon: globalTheme => <Edit color={globalTheme.colors.error} />,
      description: 'Please contact support to know why.',
    },
  },
};

export default function Activity({companyName, privacyUrl, email, activities}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const activityStatusMessageMap = ({status, action, name}) => {
    if (name && status) {
      return {
        message: `${name} ${status.toLowerCase()}`,
        icon:
          status === 'Paused' ? (
            <PausedSvg color={globalTheme.colors['dark-3']} />
          ) : (
            <PermissionSvg color={globalTheme.colors.primary} />
          ),
      };
    }
    if (!action || !status) {
      // NOTE: if something is fucked, let's not crash
      // this doesnt happen anymore but better be safe than sorry
      return null;
    }

    return ACTION_MAP[action.toLowerCase()][status.toLowerCase()];
  };

  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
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
                  size="xlarge"
                  weight="bold"
                />
                <Text size="xlarge" weight="bold">
                  {email}!
                </Text>
              </Box>
              <Box gap="small" direction="row">
                <FormattedText
                  id="home.title"
                  defaultMessage="Welcome to your "
                  size="xlarge"
                  weight="bold"
                />
                <Text size="xlarge" weight="bold">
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
                {privacyUrl ? (
                  <StyledExternalLink href={privacyUrl}>
                    <FormattedText
                      id="landing.learn-more"
                      defaultMessage="Learn about your data rights"
                    />
                  </StyledExternalLink>
                ) : (
                  <StyledLink to="/home/learn">
                    <FormattedText
                      id="landing.learn-more"
                      defaultMessage="Learn about your data rights"
                    />
                  </StyledLink>
                )}
              </Box>
              <Box direction="row" align="center">
                <Box width="30px" height="30px" color="primary">
                  <TapSvg color={globalTheme.colors.primary} />
                </Box>
                <StyledLink to="/home/contact">
                  <FormattedText
                    id="landing.contact"
                    defaultMessage="Get in touch with us"
                  />
                </StyledLink>
              </Box>
            </Box>
          </Box>
        )}
      />
      <Box>
        <RoundedBox
          containerBoxStyle={{width: 'xlarge'}}
          render={() => (
            <Box>
              <Box
                border={{side: 'bottom', color: 'light-6'}}
                pad={{horizontal: 'large', vertical: 'large'}}
              >
                <FormattedText
                  id="home.activities"
                  defaultMessage="Recent activity"
                  size="large"
                  weight={500}
                />
              </Box>
              {!activities ||
                (!activities.length && (
                  <Box pad={{horizontal: 'large', vertical: 'large'}}>
                    <FormattedText
                      id="home.no-activies"
                      defaultMessage="No recent activity."
                      color="dark-2"
                      size="medium"
                    />
                  </Box>
                ))}

              {activities &&
                activities.map((activity, i) => {
                  const activityMap = activityStatusMessageMap({
                    status: activity.status,
                    action: activity.action,
                    ...activity,
                  });

                  if (!activityMap) return null;

                  return (
                    <ActivityRecord
                      key={activity.id}
                      isLast={i === activities.length - 1}
                      message={activityMap.message}
                      description={activityMap.description}
                      icon={
                        typeof activityMap.icon === 'function'
                          ? activityMap.icon(globalTheme)
                          : activityMap.icon
                      }
                      {...activity}
                    />
                  );
                })}
            </Box>
          )}
        />
      </Box>
    </Content>
  );
}

Activity.defaultProps = {
  activities: [],
  privacyUrl: null,
};

Activity.propTypes = {
  activities: PropTypes.arrayOf(PropTypes.shape(ActivityRecord.propTypes)),
  email: PropTypes.string.isRequired,
  companyName: PropTypes.string.isRequired,
  privacyUrl: PropTypes.string,
};
