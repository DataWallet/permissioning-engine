import React, {useState, useEffect, Suspense} from 'react';
import {Route, useParams, useHistory} from 'react-router-dom';
import {Box, Tabs} from 'grommet';
import {shape, string, func} from 'prop-types';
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
import UpgradeModal from '../../../modals/dashboard/upgrade';

function Body({
  company,
  planId,
  customSubdomain,
  onCustomSubdomainChange,
  onCustomSubdomainSave,
  savingCustomSubdomain,
}) {
  const params = useParams();
  const {push: redirect} = useHistory();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const tabs = ['snippet', 'credentials'];
  const locationIndex = tabs.findIndex(tab => tab === params.tab);
  const [activeIndex, setActiveIndex] = useState(
    clamp(locationIndex, 0, tabs.length - 1),
  );

  useEffect(() => {
    const urlIndex = clamp(locationIndex, 0, tabs.length - 1);
    if (locationIndex === -1) {
      setActiveIndex(urlIndex);
      redirect(`/settings/developers/${tabs[urlIndex]}`);
    } else if (urlIndex !== activeIndex) {
      setActiveIndex(urlIndex);
    }
  }, [activeIndex, redirect, locationIndex, params, params.tab, tabs]);

  function onActive(i) {
    if (i === 1) {
      setShowUpgradeModal(true);
      return;
    }
    setActiveIndex(i);
    redirect(`/settings/developers/${tabs[i]}`);
  }

  return (
    <>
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
                  // disabled={disabled}
                  total={tabs.length}
                >
                  <Box
                    border={{side: 'top', color: 'light-3'}}
                    style={{position: 'relative'}}
                  >
                    <Route
                      path="/settings/developers/snippet"
                      render={() => (
                        <CCPASnippet
                          company={company}
                          planId={planId}
                          customSubdomain={customSubdomain}
                          onCustomSubdomainChange={onCustomSubdomainChange}
                          onCustomSubdomainSave={onCustomSubdomainSave}
                          savingCustomSubdomain={savingCustomSubdomain}
                        />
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

      {showUpgradeModal && (
        <Suspense fallback={<div />}>
          <UpgradeModal
            onDismiss={() => setShowUpgradeModal(false)}
            redirect={redirect}
          />
        </Suspense>
      )}
    </>
  );
}

Body.defaultProps = {
  company: null,
  planId: null,
  customSubdomain: '',
  onCustomSubdomainChange: () => {},
  onCustomSubdomainSave: () => {},
  savingCustomSubdomain: () => {},
};

Body.propTypes = {
  planId: string,
  company: shape({
    id: string,
  }),
  customSubdomain: string,
  onCustomSubdomainChange: func,
  onCustomSubdomainSave: func,
  savingCustomSubdomain: func,
};

function Developers({
  company,
  planId,
  customSubdomain,
  onCustomSubdomainChange,
  onCustomSubdomainSave,
  savingCustomSubdomain,
}) {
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
        render={() => (
          <Body
            company={company}
            planId={planId}
            customSubdomain={customSubdomain}
            onCustomSubdomainChange={onCustomSubdomainChange}
            onCustomSubdomainSave={onCustomSubdomainSave}
            savingCustomSubdomain={savingCustomSubdomain}
          />
        )}
      />
    </Content>
  );
}

Developers.defaultProps = Body.defaultProps;
Developers.propTypes = Body.propTypes;

export default Developers;
