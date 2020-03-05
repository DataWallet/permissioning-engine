import React, {useContext, useState} from 'react';
import {func, string, arrayOf, bool, shape, number, any} from 'prop-types';
import styled from 'styled-components';
import {CircleInformation} from 'grommet-icons';
import {Box, ThemeContext, Image, Button} from 'grommet';
import MenuItem from './item';
import MenuButton from './button';
import FormattedText from '../../formatted-text';
import ProfileButton from './profile-button';
import Checklist from '../checklist';

const InfoBadge = styled(CircleInformation)``;

const HelpBox = styled(Box)`
  position: relative;
  transition: background ease 0.3s;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.3);
  &:hover {
    color: ${props => props.theme.global.colors['dark-1']};
    background: ${props => props.theme.global.colors['light-3']};
  }
  > ${InfoBadge} {
    position: absolute;
    top: -10px;
    right: -10px;
    height: 20px;
    width: 20px;
    border-radius: 100%;
    stroke: ${props => props.theme.global.colors['light-1']};
    path {
      fill: ${props => props.theme.global.colors.alert};
    }
  }
`;

const MenuBox = styled(Box)`
  position: relative;
  width: 100%;
  z-index: 2;
`;

const Shadow = styled.div`
  position: absolute;
  transform: translate3d(0, 63%, 0);
  width: 63%;
  height: 63%;
  border-radius: 20px;
  background: rgba(0, 0, 0, 0.28);
  filter: blur(20px);
  pointer-events: none;
  align-self: center;
  & ~ div:last-child {
    z-index: 1;
  }

  @media only screen and (max-width: 576px) {
    display: none;
  }
`;

export default function MenuItems({
  size,
  onCloseMenu = null,
  email,
  companyName,
  items,
  onDisabledItemClick,
  startTour,
  showTour,
  tourEnded,
  tourOpen,
  company,
  checklistItems,
  companyApiSettings,
}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const img = globalTheme.brandSettings && globalTheme.brandSettings.logo.image;
  const [showChecklist, setShowChecklist] = useState(true);

  return (
    <>
      {size === 'small' && <MenuButton onClick={onCloseMenu} isOpen />}
      <Box
        background={size === 'small' ? 'light-1' : 'transparent'}
        height="100vh"
        pad={{top: 'xlarge', bottom: 'large', horizontal: 'large'}}
        flex={{shrink: 0}}
        justify="between"
      >
        <Box
          margin={{horizontal: 'auto'}}
          justify="start"
          align="start"
          fill="vertical"
        >
          <Box
            style={{position: 'relative'}}
            margin={{bottom: 'large'}}
            align="center"
            flex={{shrink: 0}}
          >
            <Shadow />
            <Box
              background={
                globalTheme.brandSettings &&
                globalTheme.brandSettings.logo.background
              }
              round
              width="240px"
              height="153px"
              align="center"
              justify="center"
            >
              {img && (
                <Image
                  src={img}
                  alt="Company's logo"
                  width="240px"
                  height="153px"
                  style={{borderRadius: '18px'}}
                />
              )}
            </Box>
          </Box>
          <Box
            round="medium"
            gap="medium"
            background="light-1"
            pad={{left: 'medium', vertical: 'medium', right: 'medium'}}
            width="240px"
            overflow="scroll"
          >
            {items.map(item => (
              <MenuItem
                className={item.className}
                key={item.to}
                to={item.to}
                {...item}
                onDisabledItemClick={onDisabledItemClick}
              />
            ))}
          </Box>
        </Box>
        <Box
          margin={{horizontal: size === 'small' ? 'auto' : null}}
          direction={size === 'small' ? 'column' : 'row'}
          align="center"
          justify="between"
          gap="large"
        >
          <MenuBox>
            <Shadow />
            <ProfileButton email={email} companyName={companyName} />
          </MenuBox>
        </Box>
      </Box>
      <Box
        style={{
          ...(size === 'small'
            ? null
            : {position: 'fixed', bottom: 24, right: 24}),
          textAlign: 'center',
        }}
        width={64}
        align="stretch"
        gap="small"
      >
        {checklistItems.some(item => !item.checked) && (
          <HelpBox
            background="light-1"
            round="10px"
            pad={{vertical: 'xsmall', horizontal: 'small'}}
          >
            {!showChecklist && <InfoBadge />}
            <Button
              plain
              onClick={() => setShowChecklist(b => !b)}
              label={
                <FormattedText
                  id="menu.checklist"
                  defaultMessage={`Setup ${
                    checklistItems.filter(i => i.checked).length
                  }/${checklistItems.length}`}
                  size={size === 'small' ? 'large' : 'medium'}
                  weight={500}
                />
              }
            />
          </HelpBox>
        )}

        {(showTour || tourEnded) && (
          <HelpBox
            background="light-1"
            round="10px"
            pad={{vertical: 'xsmall', horizontal: 'small'}}
          >
            {!tourOpen && !tourEnded && <InfoBadge />}
            <Button
              plain
              onClick={startTour}
              label={
                <FormattedText
                  id="layout.start-tour"
                  defaultMessage="Tutorial"
                />
              }
            />
          </HelpBox>
        )}
      </Box>

      {showChecklist && (
        <Checklist
          company={company}
          companyApiSettings={companyApiSettings}
          items={checklistItems}
          onDismiss={() => setShowChecklist(false)}
        />
      )}
    </>
  );
}

MenuItems.defaultProps = {
  onCloseMenu: () => {},
  email: '',
  companyName: '',
  items: [],
  onDisabledItemClick: () => {},
  tourEnded: false,
  tourOpen: false,
  company: {
    settings: {},
  },
  companyApiSettings: {},
};
MenuItems.propTypes = {
  size: string.isRequired,
  onCloseMenu: func,
  email: string,
  companyName: string,
  items: arrayOf(MenuItem.propTypes),
  onDisabledItemClick: func,
  startTour: func.isRequired,
  showTour: bool.isRequired,
  tourEnded: bool,
  tourOpen: bool,
  company: any, // eslint-disable-line
  companyApiSettings: any, // eslint-disable-line
  checklistItems: arrayOf(
    shape({
      textId: string,
      textDefault: string,
      onClick: func,
      checked: func,
      trialDaysEarned: number,
    }),
  ).isRequired,
};
