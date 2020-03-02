import React, {useState, useEffect} from 'react';
import {Route, useParams, useHistory} from 'react-router-dom';
import {Box, Tabs} from 'grommet';
import {shape, string} from 'prop-types';
import clamp from 'lodash/clamp';
import capitalize from 'lodash/capitalize';
import {PLAN_IDS, getTierFromPlanId} from '@datawallet/constants/ccpa';

import {Tab, TabWrapper} from '../../../components/tabs';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/dashboard/content';
import ProBadge from '../../../components/dashboard/pro-badge';

import CCPASnippet from './snippet';
import Credentials from './credentials';

function Body({company, planId}) {
  const params = useParams();
  const history = useHistory();
  const tabs = ['snippet', 'credentials'];
  const locationIndex = tabs.findIndex(tab => tab === params.tab);
  const [activeIndex, setActiveIndex] = useState(
    clamp(locationIndex, 0, tabs.length - 1),
  );

  useEffect(() => {
    const urlIndex = clamp(locationIndex, 0, tabs.length - 1);
    if (locationIndex === -1) {
      setActiveIndex(urlIndex);
      history.push(`/settings/developers/${tabs[urlIndex]}`);
    } else if (urlIndex !== activeIndex) {
      setActiveIndex(urlIndex);
    }
  }, [activeIndex, history, locationIndex, params, params.tab, tabs]);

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
              getTierFromPlanId(planId) === PLAN_IDS.TIER_1;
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
                  <Route
                    path="/settings/developers/snippet"
                    render={() => (
                      <CCPASnippet company={company} planId={planId} />
                    )}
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
  planId: null,
};

Body.propTypes = {
  planId: string,
  company: shape({
    id: string,
  }),
};

function Developers({company, planId}) {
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
        render={() => <Body company={company} planId={planId} />}
      />
    </Content>
  );
}

Developers.defaultProps = Body.defaultProps;
Developers.propTypes = Body.propTypes;

export default Developers;
