import React, {useState, useEffect} from 'react';
import {Redirect, Route, useParams, useHistory} from 'react-router-dom';
import {Box, Tabs} from 'grommet';
import {shape, oneOf, string} from 'prop-types';
import clamp from 'lodash/clamp';
import capitalize from 'lodash/capitalize';
import {PLAN_IDS} from '@datawallet/constants/ccpa';

import {Tab, TabWrapper} from '../../../components/tabs';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/dashboard/content';
import ProBadge from '../../../components/dashboard/pro-badge';

import CCPASnippet from './snippet';
import Credentials from './credentials';

function Body({company}) {
  const params = useParams();
  const history = useHistory();
  const tabs = ['snippet', 'credentials'];
  const locationIndex = tabs.findIndex(tab => tab === params.tab);
  const [activeIndex, setActiveIndex] = useState(
    clamp(locationIndex, 0, tabs.length - 1),
  );

  useEffect(() => {
    const urlIndex = clamp(locationIndex, 0, tabs.length - 1);
    if (urlIndex !== activeIndex) {
      setActiveIndex(urlIndex);
    }
  }, [activeIndex, locationIndex, params, params.tab, tabs, tabs.length]);

  function onActive(i) {
    setActiveIndex(i);
    history.push(`/settings/developers/${tabs[i]}`);
  }

  return (
    <Box border={{side: 'top', color: 'light-3'}}>
      <TabWrapper>
        <Tabs justify="start" activeIndex={activeIndex} onActive={onActive}>
          {tabs.map(tab => {
            const disabled =
              tab === 'credentials' &&
              company &&
              company.planId === PLAN_IDS.TIER_1;
            return (
              <Tab
                key={tab}
                plain
                title={
                  <Box
                    pad={{top: 'medium'}}
                    direction="row"
                    gap="small"
                    align="center"
                  >
                    {capitalize(tab)}
                    {disabled && <ProBadge />}
                  </Box>
                }
                total={tabs.length}
                disabled={disabled}
              >
                <Box
                  border={{side: 'top', color: 'light-3'}}
                  style={{position: 'relative'}}
                >
                  <Redirect
                    path="/settings/developers"
                    exact
                    to="/settings/developers/snippet"
                  />
                  <Route
                    path="/settings/developers/snippet"
                    render={() => <CCPASnippet company={company} />}
                  />
                  <Route
                    path="/settings/developers/credentials"
                    render={() => <Credentials company={company} />}
                  />
                </Box>
              </Tab>
            );
          })}
        </Tabs>
      </TabWrapper>
    </Box>
  );
}

Body.defaultProps = {
  company: null,
};

Body.propTypes = {
  company: shape({
    planId: oneOf([PLAN_IDS.TIER_1, PLAN_IDS.TIER_2]),
    id: string,
  }),
};

function Developers({company}) {
  return (
    <Content>
      <RoundedBox
        contentBoxStyle={{width: 'xlarge'}}
        headerPadding={{vertical: '0px', horizontal: '0px'}}
        headerRender={() => (
          <Box
            direction="row"
            align="center"
            justify="between"
            width="600px"
            pad="large"
            style={{position: 'relative'}}
          >
            <FormattedText
              id="settings.developers.title"
              defaultMessage="Developers"
              size="xxlarge"
              weight={500}
            />
          </Box>
        )}
        render={() => <Body company={company} />}
      />
    </Content>
  );
}

Developers.defaultProps = Body.defaultProps;
Developers.propTypes = Body.propTypes;

export default Developers;
