import React from 'react';
import {string} from 'prop-types';
import FormattedText from '../../../../formatted-text';
import {Section} from '../../common';

// eslint-disable-next-line import/prefer-default-export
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
