import React, {useState, useEffect} from 'react';
import * as R from 'ramda';
import {Box, Text, Collapsible} from 'grommet';
import Button from '@datawallet/ui/components/button';
import UseCases from '../state/use-cases';

function humanJoinArray(array) {
  return array.length === 0
    ? ''
    : array.reduce((res, next, index) => {
        const separator = index === array.length - 1 ? ' and ' : ', ';
        return `${res}${separator}${next}`;
      });
}

export default function DeleteDataModalBody({dataPointGroups}) {
  const {useCases, fetch, fetching} = UseCases.useContainer();
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    fetch();
  }, [fetch]);

  const dataPointGroupIds = dataPointGroups.map(x => x.id);
  const relevantUseCases = useCases
    .filter(uc => {
      const useCaseDataPointGroupIds = uc.dataPointGroups.map(dpg => dpg.id);
      return (
        R.intersection(useCaseDataPointGroupIds, dataPointGroupIds).length > 0
      );
    })
    .filter(
      uc =>
        uc.isOptedIn === true ||
        (uc.isOptedIn === null && uc.defaultSetting === true),
    );

  if (fetching) {
    return null;
  }

  if (relevantUseCases.length === 0) {
    return (
      <Box>
        <Text>
          You are about to delete{' '}
          <strong>{humanJoinArray(dataPointGroups.map(x => x.name))}</strong> .
          This may affect your ability to use our product.
        </Text>
      </Box>
    );
  }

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
            {relevantUseCases &&
              relevantUseCases
                .map(x => x.name)
                .map(name => <Text>&bull; {name}</Text>)}
          </Box>
        </Collapsible>
      </Box>
    </Box>
  );
}
