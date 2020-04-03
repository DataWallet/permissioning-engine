import React from 'react';
import {string, arrayOf, shape, bool} from 'prop-types';
import {Link} from 'react-router-dom';
import {Box, Text} from 'grommet';
import styled from 'styled-components';
import RoundedBox from '../../rounded-box';
import ProBadge from '../pro-badge';
import Row from './row';
import {ONBOARDING_DATA_REQUESTS_STEP} from '../onboarding';

const TextLink = styled(Text)`
  text-decoration: none;
  color: ${props => props.theme.global.colors.primary};
  font-weight: 500;
  &:hover {
    text-decoration: underline;
    color: ${props => props.theme.global.colors.primary};
  }
`;

export default function IntegrationContainer({
  baseURL,
  title,
  subtitle,
  docLink,
  rows,
  disabled,
}) {
  return (
    <RoundedBox
      className={ONBOARDING_DATA_REQUESTS_STEP.className}
      withShadow
      headerPadding={{vertical: 'large', horizontal: 'large'}}
      contentBoxStyle={{width: 'xlarge'}}
      headerRender={() => (
        <Box fill="horizontal">
          <Box direction="row" gap="medium" align="center">
            <Text size="xxlarge" weight={500}>
              {title}
            </Text>
            {disabled && <ProBadge />}
          </Box>
          <Box pad={{top: 'small'}} gap="xsmall">
            <Text size="medium" color="dark-2">
              {subtitle}
            </Text>
            {!disabled && (
              <a href={docLink} target="_blank" rel="noopener noreferrer">
                <TextLink>{title} API Documentation ›</TextLink>
              </a>
            )}
            {disabled && (
              <Link to="/settings/billing/subscription">
                <TextLink>Upgrade ›</TextLink>
              </Link>
            )}
          </Box>
        </Box>
      )}
      render={() =>
        // eslint-disable-next-line no-nested-ternary
        disabled ? null : rows.length > 0 ? (
          rows.map(data => <Row baseURL={baseURL} {...data} />)
        ) : (
          <Box pad="large" border={{side: 'top', color: 'light-3'}}>
            <Text color="dark-2">
              No integrations available yet.{' '}
              <span role="img" ariaLabel="sad">
                ☹
              </span>
            </Text>
          </Box>
        )
      }
    />
  );
}

IntegrationContainer.defaultProps = {
  baseURL: '',
  disabled: false,
};

IntegrationContainer.propTypes = {
  baseURL: string,
  title: string.isRequired,
  subtitle: string.isRequired,
  docLink: string.isRequired,
  rows: arrayOf(shape(Row.propTypes)).isRequired,
  disabled: bool,
};
