import React, {useState} from 'react';
import {Box, Image, Tabs, Tab} from 'grommet';
import styled from 'styled-components';
import RoundedBox from '../../../rounded-box';
import Row from '../row';
import * as providers from './providers';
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

/**
 *
 * @param {{apiName: keyof providers, srcSet: string[]}} param0
 */
export default function DataRequest({apiName, srcSet}) {
  const Provider = providers[apiName];
  const [pendingChanges] = useState({
    download: null,
    deletion: null,
    lookup: null,
  });

  return (
    <RoundedBox
      headerPadding={{horizontal: 'large', bottom: 'large', top: 'medium'}}
      headerRender={() => (
        <Box direction="row" align="center" justify="between" width="600px">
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
            disabled={!Object.values(pendingChanges).some(Boolean)}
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
      render={() => (
        <Box border={{side: 'horizontal', color: 'light-3'}}>
          <Tabs justify="start">
            <CustomTab
              plain
              title={<Box pad={{top: 'medium'}}>Download requests</Box>}
            >
              <Box
                height="125px"
                border={{side: 'top', color: 'light-3'}}
                pad="large"
              >
                <Provider.DownloadRequests />
              </Box>
            </CustomTab>
            <CustomTab
              plain
              title={<Box pad={{top: 'medium'}}>Deletion requests</Box>}
            >
              <Box
                height="125px"
                border={{side: 'top', color: 'light-3'}}
                pad="large"
              >
                <Provider.DeletionRequests />
              </Box>
            </CustomTab>
            <CustomTab
              plain
              title={<Box pad={{top: 'medium'}}>Lookup requests</Box>}
            >
              <Box
                height="125px"
                border={{side: 'top', color: 'light-3'}}
                pad="large"
              >
                <Provider.LookupRequests />
              </Box>
            </CustomTab>
          </Tabs>
        </Box>
      )}
    />
  );
}

DataRequest.propTypes = {
  ...Row.propTypes,
};
