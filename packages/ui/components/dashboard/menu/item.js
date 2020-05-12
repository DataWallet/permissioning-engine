import React from 'react';
import {useLocation} from 'react-router';
import {Box} from 'grommet';
import {string, arrayOf, bool, shape, node, func} from 'prop-types';
import styled from 'styled-components';
import {NavLink} from 'react-router-dom';

import FormattedText from '../../formatted-text';
import ProBadge from '../pro-badge';

export const MenuLink = styled(NavLink)`
  span {
    font-weight: 400;
  }
  svg {
    fill: currentColor;
  }
  display: flex;
  flex-direction: row;

  &:hover,
  &.active {
    span {
      color: ${props => props.theme.global.colors.white};
    }
    svg {
      color: ${props => props.theme.global.colors.white};
    }
  }

  &.active {
    span {
      font-weight: 500;
    }
  }
`;

function MenuItem({
  onDisabledItemClick,
  textId,
  textDefault,
  Icon,
  disabled,
  children,
  to,
  className,
}) {
  const {pathname} = useLocation();
  const nestedPathActive = to.split('/')[1] === pathname.split('/')[1];

  if (disabled) {
    return (
      <Box
        key={textId}
        onClick={e => {
          e.preventDefault();
          onDisabledItemClick();
        }}
        align="center"
        direction="row"
        flex={{shrink: 0}}
        gap="xsmall"
      >
        <Box direction="row" gap="small">
          {Icon && <Icon color="light-3" />}
          <FormattedText
            margin={{top: 'xsmall'}}
            id={textId}
            defaultMessage={textDefault}
            color="light-3"
          />
        </Box>
        <Box pad={{top: 'xsmall'}}>
          <ProBadge />
        </Box>
      </Box>
    );
  }

  return (
    <Box direction="row">
      {children.length === 0 && (
        <MenuLink className={className} key={textId} to={to}>
          <Box margin={{right: '10px'}}>{Icon && <Icon color="light-3" />}</Box>
          <FormattedText
            margin={{top: 'xxsmall'}}
            id={textId}
            defaultMessage={textDefault}
            color="light-3"
            weight={500}
          />
        </MenuLink>
      )}
      {children.length > 0 && (
        <Box direction="row">
          <MenuLink
            className={nestedPathActive ? null : className}
            key={textId}
            to={to}
          >
            <Box margin={{right: '10px'}}>
              <Icon color="light-3" />
            </Box>
            {!nestedPathActive && (
              <>
                <FormattedText
                  color="light-3"
                  margin={{top: 'xsmall'}}
                  id={textId}
                  defaultMessage={textDefault}
                  weight={500}
                />
              </>
            )}
          </MenuLink>
          {nestedPathActive && (
            <Box>
              {children &&
                children.map(c => (
                  <MenuLink className={c.className} key={c.textId} to={c.to}>
                    <FormattedText
                      margin={{vertical: 'xsmall'}}
                      id={c.textId}
                      defaultMessage={c.textDefault}
                      color="light-3"
                      weight={500}
                    />
                  </MenuLink>
                ))}
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}

MenuItem.defaultProps = {
  children: [],
  Icon: null,
  className: '',
};

MenuItem.propTypes = {
  onDisabledItemClick: func.isRequired,
  textId: string.isRequired,
  textDefault: string.isRequired,
  Icon: node,
  to: string.isRequired,
  disabled: bool.isRequired,
  children: arrayOf(
    shape({
      textDefault: string,
      textId: string,
      to: string,
      disabled: bool,
    }),
  ),
  className: string,
};

export default MenuItem;
