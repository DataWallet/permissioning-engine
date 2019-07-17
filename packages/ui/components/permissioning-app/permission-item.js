import React, {useState} from 'react';
import {Box, Button as GrommetButton, Collapsible, Text} from 'grommet';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import Toggle from '../toggle';

const TextBox = styled(Box)`
  max-width: 70%;
`;

const PermissionItem = ({
  name,
  description,
  shortDescription,
  data,
  handleToggleChange,
  selected,
}) => {
  const [showMore, setShowMore] = useState(false);
  return (
    <Box background="white" pad={{horizontal: 'large', vertical: 'medium'}}>
      <Box direction="row" align="center" flex={{grow: 1}}>
        <Box direction="row" justify="between" width="100vw">
          <Box pad={{left: 'small'}}>
            <Text weight="bold" size="xlarge" margin={{bottom: 'small'}}>
              {name}
            </Text>
            <TextBox pad={{bottom: 'small', top: 'xsmall'}}>
              <Text color="dark-2" margin={{bottom: 'xsmall'}}>
                {shortDescription}
              </Text>
              {description && (
                <GrommetButton
                  plain
                  onClick={() => setShowMore(!showMore)}
                  label={
                    <Text color="primary">
                      {showMore ? 'Learn less' : 'Learn more'}
                    </Text>
                  }
                />
              )}
            </TextBox>
          </Box>
          <Toggle checked={selected} onChange={handleToggleChange} />
        </Box>
      </Box>
      <Box flex={{grow: 1}} pad={{bottom: 'medium'}}>
        <Collapsible open={showMore}>
          <Box pad={{left: 'small', vertical: 'small'}}>
            <Text color="dark-2">{description}</Text>
          </Box>
        </Collapsible>
      </Box>
      <Box
        direction="row"
        pad={{top: 'medium', left: 'medium'}}
        flex={{grow: 1}}
        border={{side: 'top', color: 'light-2'}}
      >
        {data.map(entry => (
          <Box
            key={entry}
            height="2.5em"
            align="center"
            justify="center"
            margin={{horizontal: 'xsmall'}}
            background="light-2"
            round="medium"
          >
            <GrommetButton label={<Text color="dark-2">{entry}</Text>} />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

PermissionItem.defaultProps = {
  description: '',
  data: [],
};

PermissionItem.propTypes = {
  name: PropTypes.string.isRequired,
  description: PropTypes.string,
  shortDescription: PropTypes.string.isRequired,
  handleToggleChange: PropTypes.func.isRequired,
  selected: PropTypes.bool.isRequired,
  data: PropTypes.arrayOf(PropTypes.string),
};

export default PermissionItem;
