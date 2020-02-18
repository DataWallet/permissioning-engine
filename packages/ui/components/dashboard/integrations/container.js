import React from 'react';
import {string, arrayOf, shape} from 'prop-types';
import {Box, Text} from 'grommet';
import styled from 'styled-components';
import RoundedBox from '../../rounded-box';
import Row from './row';
import {ONBOARDING_DATA_REQUESTS_STEP} from '../onboarding';

const DocLink = styled(Text).attrs({as: 'a'})`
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
}) {
  return (
    <RoundedBox
      className={ONBOARDING_DATA_REQUESTS_STEP.className}
      withShadow
      headerPadding={{vertical: 'large', horizontal: 'large'}}
      contentBoxStyle={{width: 'xlarge'}}
      headerRender={() => (
        <Box fill="horizontal">
          <Text size="xxlarge" weight={500}>
            {title}
          </Text>
          <Box pad={{top: 'small'}} gap="xsmall">
            <Text size="medium" color="dark-2">
              {subtitle}
            </Text>
            <DocLink href={docLink}>{title} API Documentation ›</DocLink>
          </Box>
        </Box>
      )}
      render={() =>
        rows.length > 0 ? (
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
};

IntegrationContainer.propTypes = {
  baseURL: string,
  title: string.isRequired,
  subtitle: string.isRequired,
  docLink: string.isRequired,
  rows: arrayOf(shape(Row.propTypes)).isRequired,
};
