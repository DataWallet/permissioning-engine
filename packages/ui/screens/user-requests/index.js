import React from 'react';
import PropTypes from 'prop-types';
import omit from 'lodash/omit';
import {Box} from 'grommet';
import RequestHeader from './header';
import RequestData from './data';
import Content from '../../components/permissioning-app/content';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';

export default function Requests({requests}) {
  return (
    <Content>
      {!requests.length && (
        <Box margin={{vertical: 'large'}}>
          <RoundedBox
            render={() => (
              <Box pad="large" background="light-1">
                <FormattedText
                  id="requests.empty.title"
                  defaultMessage="No requests just yet"
                  margin={{bottom: 'medium'}}
                  size="2.85em"
                  weight="bold"
                />
                <FormattedText
                  id="requests.empty.subtitle"
                  defaultMessage="When you request a data download, deletion or lookup you can track its progress here."
                  size="large"
                />
              </Box>
            )}
          />
        </Box>
      )}
      {requests &&
        requests.map(request => (
          <RoundedBox
            key={request.requestId}
            headerRender={() => <RequestHeader {...request} />}
            headerPadding={{vertical: 'large', horizontal: 'large'}}
            render={() => <RequestData {...request} />}
            contentBackgroundColor="light-1"
          />
        ))}
    </Content>
  );
}

Requests.defaultProps = {
  requests: [],
};

Requests.propTypes = {
  requests: PropTypes.arrayOf(
    PropTypes.shape({
      ...omit(RequestHeader.propTypes, 'status'),
      ...RequestData.propTypes,
    }),
  ),
};
