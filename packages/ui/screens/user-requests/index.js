import React, {useRef, useEffect} from 'react';
import PropTypes from 'prop-types';
import omit from 'lodash/omit';
import {Box} from 'grommet';
import RequestHeader from './header';
import RequestData from './data';
import Content from '../../components/permissioning-app/content';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';

export default function Requests({highlightedRequestId, requests}) {
  const highlightedRequestElement = useRef(requests.map(() => React.createRef()));
  useEffect(() => {
    if (!highlightedRequestId) {
      return;
    }

    const idx = requests.findIndex((r) => r.requestId === highlightedRequestId)
    if (idx === -1) {
      return;
    }

    if (!highlightedRequestElement.current[idx].current) {
      return;
    }

    highlightedRequestElement.current[idx].current.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });
  }, []);

  return (
    <Content>
      {!requests.length && (
        <RoundedBox
          render={() => (
            <Box pad="large" width="large" background="light-1">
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
       requests.map((request, i) => (
          <RoundedBox
            containerBorder={{
              border: {
                color: 'primary',
                style:
                  highlightedRequestId === request.requestId
                    ? 'solid'
                    : 'hidden',
              },
            }}
            key={request.requestId}
            headerRender={() => <RequestHeader {...request} />}
            headerPadding={{vertical: 'large', horizontal: 'large'}}
            render={() => <RequestData {...request} />}
            contentBackgroundColor="light-1"
            ref={highlightedRequestElement.current[i]}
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
  highlightedRequestId: PropTypes.string,
  requests: PropTypes.arrayOf(
    PropTypes.shape({
      ...omit(RequestHeader.propTypes, 'status'),
      ...RequestData.propTypes,
    }),
  ),
};
