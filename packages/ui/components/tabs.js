import styled from 'styled-components';
import {Box, Tab as GrommetTab} from 'grommet';

function propsToAttrs({active, disabled}) {
  if (disabled) {
    return {
      color: 'dark-3',
    };
  }
  if (active) {
    return {
      color: 'primary',
    };
  }
  return {
    color: 'dark-2',
  };
}

const Tab = styled(GrommetTab).attrs(propsToAttrs)`
  width: max-content;
  text-align: center;
  &::after {
    content: '';
    height: 2px;
    background: ${props => props.theme.global.colors.primary};
    display: block;
    margin-top: 12px;
    will-change: transform;
    transform: scaleX(${props => (props.active ? '1' : '0')});
    transition: transform 0.15s ease-in-out 0s;
  }

  &:hover {
    color: ${props =>
      props.disabled ? null : props.theme.global.colors.primary};
  }
`;

const TabWrapper = styled(Box)`
  [role='tablist'] > :first-child {
    flex-wrap: nowrap;
    justify-content: flex-start;
    padding: 0 36px;
  }
  [role='tab'] {
    margin-right: 1rem;
    opacity: 1;
  }
`;

export {Tab, TabWrapper};
