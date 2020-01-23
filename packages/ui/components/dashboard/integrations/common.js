import styled from 'styled-components';
import {Box} from 'grommet';

// eslint-disable-next-line import/prefer-default-export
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
