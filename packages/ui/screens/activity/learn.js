import React from 'react';
import PropTypes from 'prop-types';
import {Box, Markdown} from 'grommet';
import styled from 'styled-components';

import RoundedBox from '../../components/rounded-box';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';

const StyledBox = styled(Box)`
  h1 {
    margin-top: 0px;
  }
  li,
  ol,
  p {
    font-size: 18px;
  }
  p {
    max-width: none;
  }
  div {
    width: 100%;
  }
`;
const LearnMore = ({privacyRights}) => {
  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{width: '100%'}}
        render={() => (
          <Box>
            <Box
              border={{side: 'bottom', color: 'light-6'}}
              align="center"
              gap="small"
              pad={{horizontal: 'large', vertical: 'large'}}
            >
              <FormattedText
                id="learn.title"
                defaultMessage="Your data rights"
                size="xlarge"
                weight="bold"
              />
            </Box>
            <StyledBox
              pad={{horizontal: 'large', vertical: 'medium'}}
              gap="small"
              direction="row"
            >
              <Markdown>{privacyRights}</Markdown>
            </StyledBox>
          </Box>
        )}
      />
    </Content>
  );
};
LearnMore.defaultProps = {
  privacyRights: '',
};

LearnMore.propTypes = {
  privacyRights: PropTypes.string,
};

export default LearnMore;
