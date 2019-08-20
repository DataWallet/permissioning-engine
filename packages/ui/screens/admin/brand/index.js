import React from 'react';
import PropTypes from 'prop-types';
import {FormNextLink, StatusGood} from 'grommet-icons';
import {Anchor, Button, Box, Image} from 'grommet';
import Content from '../../../components/permissioning-app/content';
import RoundedBox from '../../../components/rounded-box';
import LogoBox from '../../../components/data-lookup/logo-box';
import FormattedText from '../../../components/formatted-text';

function LogoSettings ({logo}) {
  return (
  <Box direction="row" justify="between">
    <Box>
      <FormattedText id="admin-logo-settings.title" defaultMessage="Wallet Logo" weight={500} size="xxlarge" margin={{bottom: "xsmall"}}/>
      <FormattedText id="admin-logo-settings.subtitle" defaultMessage="PNG or JPG 480x300 works best" color="dark-2" />
    </Box>
    <Box>
      <Box width="170px" height="104px" margin={{bottom: "medium"}}>
        <Image fit="fill" src={logo} />
      </Box>
      <Box border={{size: "small"}} round="small" height="3em" justify="center">
        <Button label={<FormattedText id="admin-logo-settings.upload-btn" defaultMessage="Upload an image" weight={300}/>} />
      </Box>
      <Box align="center" pad={{top: "small"}}>
        <Button label={<FormattedText id="admin-logo-settings.remove-btn" defaultMessage="Remove image" weight={300} color="primary"/>} plain />
      </Box>
    </Box>
  </Box>
  )
}

function BackgroundSettings ({}) {
  return (
  <Box direction="row" justify="between">
    <Box>
      <FormattedText id="admin-background-settings.title" defaultMessage="Background Image" weight={500} size="xxlarge" margin={{bottom: "xsmall"}}/>
      <FormattedText id="admin-background-settings.subtitle" defaultMessage="PNG or JPG 480x300 works best" color="dark-2" />
    </Box>
    <Box>
      <Box width="170px" height="104px" margin={{bottom: "medium"}}>
      </Box>
      <Box border={{size: "small"}} round="small" height="3em" justify="center">
        <Button label={<FormattedText id="admin-logo-settings.upload-btn" defaultMessage="Upload an image" weight={300}/>} />
      </Box>
      <Box align="center" pad={{top: "small"}}>
        <Button label={<FormattedText id="admin-logo-settings.remove-btn" defaultMessage="Remove image" weight={300} color="primary"/>} plain />
      </Box>
    </Box>
  </Box>
  )
}

export default function Brand({
  logo
}) {
  return (
    <Content>
      <RoundedBox render={() => <LogoSettings logo={logo} />} contentBoxStyle={{width: "large", pad: {vertical: "large", horizontal: "large"}}} />
      <RoundedBox render={() => <BackgroundSettings />} contentBoxStyle={{width: "large", pad: {vertical: "large", horizontal: "large"}}} />
    </Content>
  );
}

Brand.defaultProps = {
};

Brand.propTypes = {
};
