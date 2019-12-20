import React from 'react';
import {Link} from 'react-router-dom';
import {string, arrayOf, bool} from 'prop-types';
import {Box, Text, Image, Button} from 'grommet';
import styled from 'styled-components';
import {Checkmark} from 'grommet-icons';

const BgBox = styled(Box)`
  position: absolute;
  opacity: 0.1;
  z-index: 0;
  pointer-events: none;
`;
const RowBox = styled(Box)`
  position: relative;
  img {
    flex-shrink: 0;
    background: white;
    border-radius: 5px;
  }
`;

const Badge = styled(Button)`
  cursor: unset;
  span {
    /*
      idk why it needs to be 18px to be perfectly centered
      maybe capital letters?
    */
    line-height: 18px;
  }
  svg {
    margin-top: 3px;
  }
`;

export default function Row({
  baseURL,
  srcSet,
  apiName,
  name,
  description,
  partner,
  highlighted,
  activeItems,
  isConnected,
  expired,
}) {
  return (
    <Link key={apiName} to={`${baseURL}/${apiName}`}>
      <RowBox border={{side: 'top', color: 'light-3'}} fill="horizontal">
        {highlighted && <BgBox fill background="primary" />}
        <Box
          style={{opacity: isConnected ? 1 : 0.5}}
          pad={{
            horizontal: 'large',
            top: 'large',
            bottom: activeItems && activeItems.length > 0 ? '0' : 'large',
          }}
          direction="row"
          gap="large"
        >
          <Image
            srcSet={srcSet
              .map((url, index) => `${url} ${index + 1}x`)
              .join(', ')}
            height={80}
            width={180}
            style={{objectFit: 'scale-down'}}
          />
          <Box gap="small">
            <Text weight={500}>
              {name}
              {partner && <Text color="dark-2"> | Preferred Partner</Text>}
              {expired && <Text color="alert"> Please re-sync {name}</Text>}
            </Text>
            <Text color="dark-2">{description}</Text>
          </Box>
        </Box>
        {activeItems && activeItems.length > 0 && (
          <Box
            direction="row"
            pad={{horizontal: 'large', bottom: 'large', top: 'medium'}}
            flex={{grow: 1}}
            wrap
            gap="small"
          >
            {activeItems.map((str, i) => (
              <Box
                // eslint-disable-next-line react/no-array-index-key
                key={i}
                align="center"
                justify="center"
                flex={{shrink: 0}}
                margin={{bottom: 'small'}}
                background="primary"
                round="medium"
              >
                <Badge
                  label={
                    <Box direction="row" gap="small" pad="xsmall">
                      <Checkmark size="small" color="white" />
                      <Text color="white" size="small" weight={400}>
                        {str}
                      </Text>
                    </Box>
                  }
                />
              </Box>
            ))}
          </Box>
        )}
      </RowBox>
    </Link>
  );
}

Row.defaultProps = {
  partner: false,
  highlighted: false,
  activeItems: [],
  isConnected: false,
  expired: false,
};

Row.propTypes = {
  baseURL: string.isRequired,
  srcSet: arrayOf(string).isRequired,
  name: string.isRequired,
  description: string.isRequired,
  partner: bool,
  highlighted: bool,
  activeItems: arrayOf(string),
  apiName: string.isRequired,
  isConnected: bool,
  expired: bool,
};
