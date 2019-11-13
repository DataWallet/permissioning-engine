import React, {useState} from 'react';
import {withRouter} from 'react-router';
import {Box, Image, Tabs, Tab} from 'grommet';
import styled from 'styled-components';
import {func} from 'prop-types';
import clamp from 'lodash/clamp';
import {ACTIONS} from '@datawallet/constants/cosmos';
import RoundedBox from '../../../rounded-box';
import Row from '../row';
import Button from '../../../button';
import FormattedText from '../../../formatted-text';

const CustomTab = styled(Tab).attrs(({active}) => ({
  color: active ? 'primary' : 'dark-2',
}))`
  margin-left: 32px;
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
    color: ${props => props.theme.global.colors.primary};
  }
`;

const BgBox = styled(Box)`
  position: absolute;
  opacity: 0.1;
  z-index: 0;
  pointer-events: none;
  width: 100%;
  height: 100%;
  top: 0;
  right: 0;
`;

// eslint-disable-next-line react/prop-types
function Body({children, history, apiName, match}) {
  const tabs = [
    [ACTIONS.DOWNLOAD, 'Download requests'],
    [ACTIONS.DELETE, 'Deletion requests'],
    [ACTIONS.LOOKUP, 'Lookup requests'],
  ];

  const locationIndex = tabs.findIndex(
    // eslint-disable-next-line react/prop-types
    ([action]) => action === match.params.requestType,
  );
  const [activeIndex, setActiveIndex] = useState(
    clamp(locationIndex, 0, tabs.length - 1),
  );

  function onActive(i) {
    setActiveIndex(i);
    // eslint-disable-next-line react/prop-types
    history.push(`/integrations/${apiName}/${tabs[i][0]}`);
  }

  return (
    <Box border={{side: 'top', color: 'light-3'}}>
      <Tabs justify="start" activeIndex={activeIndex} onActive={onActive}>
        {tabs.map(([action, title]) => (
          <CustomTab
            key={action}
            plain
            title={<Box pad={{top: 'medium'}}>{title}</Box>}
          >
            <Box border={{side: 'top', color: 'light-3'}}>{children}</Box>
          </CustomTab>
        ))}
      </Tabs>
    </Box>
  );
}
const RoutedBody = withRouter(Body);

export default function DataRequest({
  onSave,
  srcSet,
  apiName,
  highlighted,
  children,
}) {
  return (
    <RoundedBox
      contentBoxStyle={{width: 'xlarge'}}
      headerPadding={{vertical: '0px', horizontal: '0px'}}
      headerRender={() => (
        <Box
          direction="row"
          align="center"
          justify="between"
          width="600px"
          pad={{horizontal: 'large', bottom: 'large', top: 'medium'}}
          style={{position: 'relative'}}
        >
          {highlighted && <BgBox background="primary" fill />}
          <Image
            srcSet={srcSet
              .map((url, index) => `${url} ${index + 1}x`)
              .join(', ')}
            height={80}
            width={180}
          />
          <Button
            size="large"
            primary
            onClick={onSave}
            disabled={!onSave}
            label={
              <Box pad={{horizontal: 'medium'}}>
                <FormattedText
                  id="integrations.data-request.save"
                  defaultMessage="Save"
                  color="white"
                />
              </Box>
            }
          />
        </Box>
      )}
      render={() => <RoutedBody apiName={apiName}>{children}</RoutedBody>}
    />
  );
}

DataRequest.propTypes = {
  ...Row.propTypes,
  onSave: func.isRequired,
};
