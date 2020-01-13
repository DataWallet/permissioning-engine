import React from 'react';
import styled from 'styled-components';
import {Box} from 'grommet';
import {string} from 'prop-types';
import FormattedText from '../../../../formatted-text';

export const Section = styled(Box).attrs(props => ({
  pad: props.pad || 'large',
  border: {side: 'bottom', color: 'light-3'},
  overflow: 'visible',
}))`
  > :first-child {
    font-weight: 500;
    strong {
      text-decoration: underline;
    }
  }
  &:last-child {
    border: none;
  }
`;

export const DataCategoryDescription = ({id}) => (
  <Section pad={{horizontal: 'large', vertical: 'small'}} border={{}}>
    <FormattedText
      size="medium"
      color="dark-2"
      id={`${id}.description`}
      defaultMessage="Allow users to request the categories of information you have on them, sources for this information, purposes for data usage and if applicable, third parties you have shared the data with."
    />
  </Section>
);

DataCategoryDescription.propTypes = {
  id: string.isRequired,
};
