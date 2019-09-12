import React, {useState, useEffect} from 'react';
import {Box, Text, Collapsible} from 'grommet';
import Button from '@datawallet/ui/components/button';
import User from '../state/user';
import {getUseCasesToBeDisabled} from '../state/data-point-groups';

function humanJoinArray(array) {
  return array.length === 0
    ? ''
    : array.reduce((res, next, index) => {
        const separator = index === array.length - 1 ? ' and ' : ', ';
        return `${res}${separator}${next}`;
      });
}

export default function DeleteDataModalBody({dataPointGroups}) {
  const {userId} = User.useContainer();
  const [showMore, setShowMore] = useState(false);
  const [useCases, setUseCases] = useState([]);

  const dataPointGroupIds = dataPointGroups.map(x => x.id);
  useEffect(() => {
    function fetchUseCases() {
      return getUseCasesToBeDisabled({
        dataPointGroupIds,
        userId,
        full: true,
        filterOptedOut: false,
      }).then(useCasesWithGroups =>
        setUseCases(useCasesWithGroups.map(({useCase}) => useCase)),
      );
    }
    fetchUseCases();
  }, [].concat(dataPointGroupIds, userId)); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box>
      <Box>
        <Text>
          Deleting{' '}
          <strong>{humanJoinArray(dataPointGroups.map(x => x.name))}</strong>{' '}
          will also disable the following services that use these data…
        </Text>
        <Button
          pad={0}
          align="start"
          plain
          onClick={() => setShowMore(!showMore)}
          label={
            <Text color="primary">
              {showMore ? 'Hide services' : 'Show services'}
            </Text>
          }
        />
      </Box>
      <Box flex={{grow: 1}} pad={{horizontal: 'medium'}}>
        <Collapsible open={showMore}>
          <Box direction="column" gap="small" pad={{bottom: 'medium'}}>
            {useCases &&
              useCases.map(x => x.name).map(name => <Text>&bull; {name}</Text>)}
          </Box>
        </Collapsible>
      </Box>
    </Box>
  );
}
