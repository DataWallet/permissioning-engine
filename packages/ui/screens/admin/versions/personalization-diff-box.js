/* eslint-disable react/forbid-prop-types */
import React from 'react';
import PropTypes from 'prop-types';
import * as R from 'ramda';
import {Box, Text} from 'grommet';
import {FormNextLink} from 'grommet-icons';
import {EDITED, ADDED} from '@datawallet/constants/diff-types';
import FormattedText from '../../../components/formatted-text';
import {DIFF_BOX_TYPES} from './constants';
import CrossedText from '../../../components/crossed-text';

const PersonalizationDiffBox = ({diff}) => {
  const isNew = Object.keys(diff.original || {}).length === 0;
  return (
    <Box
      round="small"
      border={{color: 'light-5'}}
      width="xlarge"
      margin={{vertical: 'medium'}}
      overflow="hidden"
    >
      <Box
        pad={{horizontal: 'medium', vertical: 'medium'}}
        border={{side: 'bottom', color: 'light-2'}}
      >
        <FormattedText
          weight={500}
          size="large"
          id="versions.diff-box-text"
          defaultMessage={`${isNew ? 'Deployed initial' : 'Updated'} branding`}
        />
      </Box>
      <Box
        background={DIFF_BOX_TYPES[isNew ? ADDED : EDITED].color}
        gap="small"
      >
        {['Permissions', 'Data objects', 'Data sources']
          .map(
            (text, index) =>
              !R.equals(
                R.path(['original', 'sections', index], diff),
                R.path(['edit', 'sections', index], diff),
              ) && (
                <Box
                  key={text}
                  pad={{horizontal: 'medium', vertical: 'medium'}}
                  border={{side: 'bottom', color: 'dark-4'}}
                >
                  <Text weight={500} color="dark-2">
                    {text} Section Description
                  </Text>
                  {R.path(['original', 'sections', index], diff) && (
                    <CrossedText
                      wordBreak="break-all"
                      weight={500}
                      size="large"
                      color="dark-2"
                    >
                      {R.path(['original', 'sections', index], diff)}
                    </CrossedText>
                  )}
                  <Text
                    wordBreak="break-all"
                    weight={500}
                    size="large"
                    margin={{top: 'small'}}
                  >
                    {R.path(['edit', 'sections', index], diff) ||
                      'No text available'}
                  </Text>
                </Box>
              ),
          )
          .filter(Boolean)}
        {!R.equals(
          R.path(['original', 'primary'], diff),
          R.path(['edit', 'primary'], diff),
        ) && (
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Primary color
            </Text>
            <Box
              direction="row"
              gap="small"
              align="center"
              pad={{top: 'small'}}
            >
              {R.path(['original', 'primary'], diff) && (
                <>
                  <Box
                    round="small"
                    background={R.path(['original', 'primary'], diff)}
                    width="35px"
                    height="35px"
                  />
                  <FormNextLink size="medium" />
                </>
              )}
              <Box
                round="small"
                background={R.path(['edit', 'primary'], diff)}
                width="35px"
                height="35px"
              />
            </Box>
          </Box>
        )}
        {!R.equals(
          R.path(['original', 'background', 'color'], diff),
          R.path(['edit', 'background', 'color'], diff),
        ) && (
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Background color
            </Text>
            <Box
              direction="row"
              gap="small"
              align="center"
              pad={{top: 'small'}}
            >
              {R.path(['original', 'background', 'color'], diff) && (
                <>
                  <Box
                    round="small"
                    background={R.path(
                      ['original', 'background', 'color'],
                      diff,
                    )}
                    width="35px"
                    height="35px"
                  />
                  <FormNextLink size="medium" />
                </>
              )}
              <Box
                round="small"
                background={R.path(['edit', 'background', 'color'], diff)}
                width="35px"
                height="35px"
              />
            </Box>
          </Box>
        )}
        {!R.equals(
          R.path(['original', 'background', 'opacity'], diff),
          R.path(['edit', 'background', 'opacity'], diff),
        ) && (
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Background image opacity
            </Text>
            {!isNew && (
              <CrossedText
                wordBreak="break-all"
                weight={500}
                size="large"
                color="dark-2"
              >
                {`${(R.path(['original', 'background', 'opacity'], diff) || 0) *
                  100}%`}
              </CrossedText>
            )}
            <Text
              wordBreak="break-all"
              weight={500}
              size="large"
              margin={{top: 'small'}}
            >
              {`${(R.path(['edit', 'background', 'opacity'], diff) || 0) *
                100}%`}
            </Text>
          </Box>
        )}
        {!R.equals(
          R.path(['original', 'background', 'image'], diff),
          R.path(['edit', 'background', 'image'], diff),
        ) && (
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Background image
            </Text>
            <Box
              direction="row"
              gap="small"
              align="center"
              pad={{top: 'small'}}
            >
              {R.path(['original', 'background', 'image'], diff) && (
                <>
                  <Box
                    round="xsmall"
                    background={{
                      image: `url(${R.path(
                        ['original', 'background', 'image'],
                        diff,
                      )})`,
                    }}
                    width="96px"
                    height="60px"
                  />
                  <FormNextLink size="medium" />
                </>
              )}
              <Box
                round="xsmall"
                background={{
                  image: `url(${R.path(
                    ['edit', 'background', 'image'],
                    diff,
                  )})`,
                }}
                width="96px"
                height="60px"
              />
            </Box>
          </Box>
        )}
        {!R.equals(
          R.path(['original', 'logo', 'image'], diff),
          R.path(['edit', 'logo', 'image'], diff),
        ) && (
          <Box
            pad={{horizontal: 'medium', vertical: 'medium'}}
            border={{side: 'bottom', color: 'dark-4'}}
          >
            <Text weight={500} color="dark-2">
              Logo image
            </Text>
            <Box
              direction="row"
              gap="small"
              align="center"
              pad={{top: 'small'}}
            >
              {R.path(['original', 'logo', 'image'], diff) && (
                <>
                  <Box
                    round="xsmall"
                    background={{
                      image: `url(${R.path(
                        ['original', 'logo', 'image'],
                        diff,
                      )})`,
                    }}
                    width="96px"
                    height="60px"
                  />
                  <FormNextLink size="medium" />
                </>
              )}
              <Box
                round="xsmall"
                background={{
                  image: `url(${R.path(['edit', 'logo', 'image'], diff)})`,
                }}
                width="96px"
                height="60px"
              />
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
};

PersonalizationDiffBox.propTypes = {
  diff: PropTypes.shape({
    original: PropTypes.object,
    edit: PropTypes.object,
  }).isRequired,
};

export default PersonalizationDiffBox;
