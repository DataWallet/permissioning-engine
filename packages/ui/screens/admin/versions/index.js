import React, {useState, useEffect} from 'react';
import capitalize from 'lodash/capitalize';
import PropTypes from 'prop-types';
import {withRouter} from 'react-router';
import styled from 'styled-components';
import {Box, Text, Tabs, Tab} from 'grommet';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';

const CustomTab = styled(Tab).attrs(({active}) => ({
  color: active ? 'primary' : 'dark-2',
}))`
  padding: 15px 0px 15px 36px;
  &::after {
    content: '';
    height: 2px;
    background: ${props => props.theme.global.colors.primary};
    display: block;
    position: relative;
    top: 16px;
    will-change: transform;
    transform: scaleX(${props => (props.active ? '1' : '0')});
    transition: transform 0.15s ease-in-out 0s;
  }

  &:hover {
    color: ${props => props.theme.global.colors.primary};
  }
`;

const Header = () => {
  return (
    <Box
      pad={{vertical: 'large', horizontal: 'large'}}
      direction="row"
      justify="between"
      border={{side: 'bottom', color: 'light-2'}}
    >
      <Box>
        <FormattedText
          id="versions.header-title"
          defaultMessage="Version History"
          weight={500}
          size="xxlarge"
        />
      </Box>
    </Box>
  );
};

const Content = withRouter(({history, match, children}) => {
  const tabs = ['versions', 'new', 'developers'];

  const locationIndex = tabs.findIndex(tab => tab === match.params.tab);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(locationIndex < 0 ? 0 : locationIndex);
  }, [locationIndex]);

  function onActive(i) {
    if (tabs[i] === 'developers') {
      history.push(`/settings/${tabs[i]}`);
      return;
    }
    setActiveIndex(i);
    history.push(`/deploy/${tabs[i]}`);
  }

  return (
    <Box direction="row" justify="between">
      <Tabs
        justify="start"
        activeIndex={activeIndex}
        onActive={onActive}
        flex={{grow: 1}}
      >
        {tabs.map(title => (
          <CustomTab
            key={title}
            plain
            title={
              <Text weight={500} size="large">
                {capitalize(title)}
              </Text>
            }
          >
            <Box border={{side: 'top', color: 'light-2'}}>{children}</Box>
          </CustomTab>
        ))}
      </Tabs>
    </Box>
  );
});
export default function Deploy({children}) {
  return (
    <RoundedBox
      contentBoxStyle={{width: 'xlarge'}}
      headerPadding={{}}
      headerRender={() => <Header />}
      render={() => <Content>{children}</Content>}
    />
  );
}

Deploy.propTypes = {
  children: PropTypes.node.isRequired,
};
