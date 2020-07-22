import React, {useContext} from 'react';
import {bool} from 'prop-types';
import {NavLink} from 'react-router-dom';
import styled from 'styled-components';
import {Box, ThemeContext} from 'grommet';
import {FormNext, Clear, Edit} from 'grommet-icons';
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

export default function DataManagement({doNotSellDisabled, rectifyEnabled}) {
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
                <Box width="30px" height="30px">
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
                    defaultMessage="See how each data category is used and sourced"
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
                <Box width="30px" height="30px">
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
                    defaultMessage="Request a download file for specific data categories or for all of your data"
                    weight={400}
                    color="dark-2"
                  />
                </Box>
                <Box pad={{top: 'small'}} flex={{grow: 1}}>
                  <FormNext color="green-1" />
                </Box>
              </StyledBox>
            </NavLink>
            <NavLink to="/data/lookup">
              <StyledBox
                pad={{horizontal: 'large', vertical: 'large'}}
                flex={{grow: 1}}
                direction="row"
                gap="medium"
                justify="between"
                align="start"
              >
                <Box width="30px" height="30px">
                  <Download color={globalTheme.colors.primary} />
                </Box>
                <Box gap="small" flex={{shrink: 2}}>
                  <FormattedText
                    id="data-mangement.explore-title"
                    defaultMessage="Request a copy of your data categories"
                    size="large"
                    weight={500}
                  />
                  <FormattedText
                    id="data-mangement.explore-description"
                    defaultMessage="Request a download file for specific data categories"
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
                    defaultMessage="Request that we delete specific data categories or all of your data"
                    weight={400}
                    color="dark-2"
                  />
                </Box>
                <Box pad={{top: 'small'}} flex={{grow: 1}}>
                  <FormNext color="green-1" />
                </Box>
              </StyledBox>
            </NavLink>
            {!doNotSellDisabled && (
              <NavLink to="/data/sale">
                <StyledBox
                  pad={{horizontal: 'large', vertical: 'large'}}
                  flex={{grow: 1}}
                  direction="row"
                  gap="medium"
                  justify="between"
                  align="start"
                >
                  <Box width="30px" height="30px">
                    <Clear color={globalTheme.colors.primary} />
                  </Box>
                  <Box gap="small" flex={{shrink: 2}}>
                    <FormattedText
                      id="data-mangement.explore-title"
                      defaultMessage="Do not sell my data"
                      size="large"
                      weight={500}
                    />
                    <FormattedText
                      id="data-mangement.explore-description"
                      defaultMessage="Request that we stop selling your data to anyone"
                      weight={400}
                      color="dark-2"
                    />
                  </Box>
                  <Box pad={{top: 'small'}} flex={{grow: 1}}>
                    <FormNext color="green-1" />
                  </Box>
                </StyledBox>
              </NavLink>
            )}
            {rectifyEnabled && (
              <NavLink to="/data/rectify">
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
                    <Edit color={globalTheme.colors.primary} />
                  </Box>
                  <Box gap="small" flex={{shrink: 2}}>
                    <FormattedText
                      id="data-mangement.explore-title"
                      defaultMessage="Rectify your data"
                      size="large"
                      weight={500}
                    />
                    <FormattedText
                      id="data-mangement.explore-description"
                      defaultMessage="Request that we rectify some parts of your data that you deem inaccurate"
                      weight={400}
                      color="dark-2"
                    />
                  </Box>
                  <Box pad={{top: 'small'}} flex={{grow: 1}}>
                    <FormNext color="green-1" />
                  </Box>
                </StyledBox>
              </NavLink>
            )}
          </Box>
        )}
      />
    </Content>
  );
}
DataManagement.propTypes = {
  doNotSellDisabled: bool,
  rectifyEnabled: bool,
};

DataManagement.defaultProps = {
  doNotSellDisabled: false,
  rectifyEnabled: false,
};
