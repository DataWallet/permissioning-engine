import React from 'react';
import PropTypes from 'prop-types';
import omit from 'lodash/omit';
import RequestHeader from './header';
import RequestData from './data';
import Content from '../../components/permissioning-app/content';
import RoundedBox from '../../components/rounded-box';
import FormattedText from '../../components/formatted-text';


export default function Requests({
  requests
}) {
  return (
    <Content>
      {!requests && <FormattedText id="requests.no-requests" defaultMessage="No requests yet."/>}
      {requests && requests.map(request => (
        <RoundedBox
          headerRender={() => <RequestHeader {...request}/>}
          headerPadding={{vertical: "large", horizontal: "large"}}
          render={() => <RequestData {...request} />}
          contentBackgroundColor="light-1"
        />
      ))}
  </Content>
  );
}

Requests.defaultProps = {
  requests: null,
};

Requests.propTypes = {
  requests: PropTypes.arrayOf(PropTypes.shape({
    ...omit(RequestHeader.propTypes, 'status'),
    ...RequestData.propTypes
  })),
};
