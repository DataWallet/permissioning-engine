import React from 'react';
import {string} from 'prop-types';
import {Box} from 'grommet';
import {Close} from 'grommet-icons';
import ExternalLink from '../external-link';

const Exit = ({companyUrl}) => (
  <Box
    direction="row"
    alignSelf="end"
    align="center"
    style={{position: 'fixed', top: 24, right: 24}}
  >
    <ExternalLink
      href={companyUrl || '#close'}
      style={{textDecoration: 'none'}}
      openWindow={false}
    >
      <Box background="white" round="50%" pad="small">
        <Close color="black" />
      </Box>
    </ExternalLink>
  </Box>
);

Exit.propTypes = {
  companyUrl: string.isRequired,
};

export default Exit;
