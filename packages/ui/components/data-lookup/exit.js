import React from 'react';
import {string} from 'prop-types';
import {Box} from 'grommet';
import {Close} from 'grommet-icons';

const Exit = ({companyUrl}) => (
  <Box
    direction="row"
    alignSelf="end"
    align="center"
    style={{position: 'fixed', top: 24, right: 24}}
  >
    <a href={companyUrl} style={{textDecoration: 'none'}}>
      <Box background="white" round="50%" pad="small">
        <Close color="black" />
      </Box>
    </a>
  </Box>
);

Exit.propTypes = {
  companyUrl: string.isRequired,
};

export default Exit;
