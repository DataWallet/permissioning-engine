import React, {useContext} from 'react';
import {NavLink} from 'react-router-dom';
import styled from 'styled-components';
import {Box, ThemeContext} from 'grommet';
import {FormNext} from 'grommet-icons';
import OutlineLogo from '../../svg/logo-outline.svg';
import Download from '../../svg/download.svg';
import Explore from '../../svg/explore.svg';
import Trash from '../../svg/trash.svg';
import RoundedBox from '../../components/rounded-box';

import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';

const StyledBox = styled(Box)`
  transition: 0.2s all;
  border-bottom: ${({isLast, theme}) =>
    isLast ? 'none' : `1px solid ${theme.global.colors['light-6']}}`};
  &:hover {
    background: ${({theme}) => theme.global.colors['light-3']};
  }
  &:last-child {
    border-bottom-right-radius: ${({isLast}) => (isLast ? '22px' : 0)};
    border-bottom-left-radius: ${({isLast}) => (isLast ? '22px' : 0)};
  }
  cursor: pointer;
`;

export default function DataManagement() {
  const {global: globalTheme} = useContext(ThemeContext);
  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{width: 'xlarge'}}
        render={() => (
          <Box>
            <Box
              pad={{horizontal: 'large', vertical: 'large'}}
              align="center"
              gap="small"
              border={{side: 'bottom', color: 'light-6'}}
            >
              <Box width="42px" height="44px" color="primary">
                <OutlineLogo color={globalTheme.colors.primary} />
              </Box>
              <FormattedText
                id="data-mangement.title"
                defaultMessage="Your data"
                size="xxlarge"
                weight={500}
              />
            </Box>
            <NavLink to="/data/explore">
              <StyledBox
                pad={{horizontal: 'large', vertical: 'large'}}
                flex={{grow: 1}}
                direction="row"
                gap="medium"
                justify="between"
                align="start"
              >
                <Box width="45px" height="45px">
                  <Explore color={globalTheme.colors.primary} />
                </Box>
                <Box gap="small" flex={{shrink: 2}}>
                  <FormattedText
                    id="data-mangement.explore-title"
                    defaultMessage="Explore your data"
                    size="large"
                    weight={500}
                  />
                  <FormattedText
                    id="data-mangement.explore-description"
                    defaultMessage="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                    weight={400}
                    color="dark-2"
                  />
                </Box>
                <Box pad={{top: 'small'}} flex={{grow: 1}}>
                  <FormNext color="green-1" />
                </Box>
              </StyledBox>
            </NavLink>
            <NavLink to="/data/download">
              <StyledBox
                pad={{horizontal: 'large', vertical: 'large'}}
                flex={{grow: 1}}
                direction="row"
                gap="medium"
                justify="between"
                align="start"
              >
                <Box width="40px" height="40px">
                  <Download color={globalTheme.colors.primary} />
                </Box>
                <Box gap="small" flex={{shrink: 2}}>
                  <FormattedText
                    id="data-mangement.explore-title"
                    defaultMessage="Request a copy of your data"
                    size="large"
                    weight={500}
                  />
                  <FormattedText
                    id="data-mangement.explore-description"
                    defaultMessage="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                    weight={400}
                    color="dark-2"
                  />
                </Box>
                <Box pad={{top: 'small'}} flex={{grow: 1}}>
                  <FormNext color="green-1" />
                </Box>
              </StyledBox>
            </NavLink>
            <NavLink to="/data/delete">
              <StyledBox
                pad={{horizontal: 'large', vertical: 'large'}}
                flex={{grow: 1}}
                direction="row"
                gap="medium"
                justify="between"
                align="start"
                isLast
              >
                <Box width="30px" height="30px">
                  <Trash color={globalTheme.colors.primary} />
                </Box>
                <Box gap="small" flex={{shrink: 2}}>
                  <FormattedText
                    id="data-mangement.explore-title"
                    defaultMessage="Delete your data"
                    size="large"
                    weight={500}
                  />
                  <FormattedText
                    id="data-mangement.explore-description"
                    defaultMessage="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                    weight={400}
                    color="dark-2"
                  />
                </Box>
                <Box pad={{top: 'small'}} flex={{grow: 1}}>
                  <FormNext color="green-1" />
                </Box>
              </StyledBox>
            </NavLink>
            <NavLink to="/data/ccpa-matrix">
              <StyledBox
                pad={{horizontal: 'large', vertical: 'large'}}
                flex={{grow: 1}}
                direction="row"
                gap="medium"
                justify="between"
                align="start"
                isLast
              >
                <Box width="30px" height="30px">
                  <Trash color={globalTheme.colors.primary} />
                </Box>
                <Box gap="small" flex={{shrink: 2}}>
                  <FormattedText
                    id="data-mangement.explore-title"
                    defaultMessage="Explore the CCPA data matrix"
                    size="large"
                    weight={500}
                  />
                  <FormattedText
                    id="data-mangement.explore-description"
                    defaultMessage="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                    weight={400}
                    color="dark-2"
                  />
                </Box>
                <Box pad={{top: 'small'}} flex={{grow: 1}}>
                  <FormNext color="green-1" />
                </Box>
              </StyledBox>
            </NavLink>
          </Box>
        )}
      />
    </Content>
  );
}
DataManagement.propTypes = {};
