import React, {useRef, useEffect} from 'react';
import PropTypes from 'prop-types';
import omit from 'lodash/omit';
import {Box} from 'grommet';
import RequestHeader from './header';
import RequestData from './data';
import Content from '../../components/permissioning-app/content';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';

export default function Requests({
  highlightedRequestId,
  requests,
  onDownloadClick,
}) {
  const highlightedRequestElement = useRef(null);
  useEffect(() => {
    if (!highlightedRequestElement.current) {
      return;
    }

    highlightedRequestElement.current.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });
  }, []);

  return (
    <Content>
      {requests.length === 0 && (
        <RoundedBox
          render={() => (
            <Box pad="large" width="large">
              <FormattedText
                id="requests.empty.title"
                defaultMessage="No requests just yet"
                margin={{bottom: 'small'}}
                size="xxlarge"
                weight={500}
              />
              <FormattedText
                id="requests.empty.subtitle"
                defaultMessage="When you request a data download, deletion or lookup you can track its progress here."
                size="large"
                color="dark-2"
              />
            </Box>
          )}
        />
      )}
      {requests &&
        requests.map(request => (
          <RoundedBox
            containerBorder={{
              border: {
                color: 'primary',
                style: highlightedRequestId === request.id ? 'solid' : 'hidden',
              },
            }}
            key={request.id}
            headerRender={() => <RequestHeader {...request} />}
            headerPadding={{vertical: 'large', horizontal: 'large'}}
            render={() => (
              <RequestData {...request} onDownloadClick={onDownloadClick} />
            )}
            contentBackgroundColor="light-1"
            ref={
              highlightedRequestId === request.id
                ? highlightedRequestElement
                : undefined
            }
          />
        ))}
    </Content>
  );
}

Requests.defaultProps = {
  highlightedRequestId: null,
  requests: [],
};

Requests.propTypes = {
  onDownloadClick: PropTypes.func.isRequired,
  highlightedRequestId: PropTypes.string,
  requests: PropTypes.arrayOf(
    PropTypes.shape({
      ...omit(RequestHeader.propTypes, 'status'),
      ...RequestData.propTypes,
    }),
  ),
};
