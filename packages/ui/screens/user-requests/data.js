import React from 'react';
import PropTypes from 'prop-types';
import {Anchor, Box, Button, Text} from 'grommet';
import {STATUSES, ACTIONS} from '@datawallet/constants/cosmos';
import FormattedText from '../../components/formatted-text';

export default function RequestData({
  address,
  link,
  email,
  phone,
  status,
  action,
  error,
}) {
  const showData = error || action === ACTIONS.LOOKUP;
  const downloadReady = status === STATUSES.DOWNLOAD_READY;

  if (!downloadReady && !showData) {
    return <Box width="large" />;
  }

  if (error) {
    return (
      <Box
        border={{
          side: 'top',
          color: 'light-2',
          style: 'solid',
        }}
        pad={{horizontal: 'medium'}}
        width="large"
      >
        {showData && (
          <>
            <Box
              direction="row"
              border={{side: 'bottom', color: 'light-2'}}
              pad={{vertical: 'medium', horizontal: 'medium'}}
            >
              <Box width="xsmall">
                <FormattedText
                  id="requests-data.error"
                  defaultMessage="Error"
                  color="dark-1"
                />
              </Box>
              <Box pad={{left: 'large'}}>
                <Text color="dark-2">{error}</Text>
              </Box>
            </Box>
          </>
        )}
      </Box>
    );
  }

  return (
    <Box
      border={{
        side: 'top',
        color: 'light-2',
        style: showData || downloadReady ? 'solid' : 'none',
      }}
      pad={{horizontal: 'medium'}}
      width="large"
    >
      {showData && (
        <>
          <Box
            direction="row"
            border={{side: 'bottom', color: 'light-2'}}
            pad={{vertical: 'medium', horizontal: 'medium'}}
          >
            <Box width="xsmall">
              <FormattedText
                id="requests-data.address"
                defaultMessage="Address"
                color="dark-1"
              />
            </Box>
            <Box pad={{left: 'large'}}>
              <Text color="dark-2">{address}</Text>
            </Box>
          </Box>
          <Box
            direction="row"
            border={{side: 'bottom', color: 'light-2'}}
            pad={{vertical: 'medium', horizontal: 'medium'}}
          >
            <Box width="xsmall">
              <FormattedText
                id="requests-data.phone"
                defaultMessage="Phone"
                color="dark-1"
              />
            </Box>
            <Box pad={{left: 'large'}}>
              <Text color="dark-2">{phone}</Text>
            </Box>
          </Box>
          <Box
            direction="row"
            border={{side: 'bottom', color: 'light-2'}}
            pad={{vertical: 'medium', horizontal: 'medium'}}
          >
            <Box width="xsmall">
              <FormattedText
                id="requests-data.email"
                defaultMessage="Email"
                color="dark-1"
              />
            </Box>
            <Box pad={{left: 'large'}}>
              <Text color="dark-2">{email}</Text>
            </Box>
          </Box>
        </>
      )}
      {downloadReady && (
        <Box pad={{vertical: 'medium', horizontal: 'medium'}} align="end">
          <Box
            background="primary"
            width="10em"
            height="3.5em"
            justify="center"
            round="small"
          >
            <Button
              label={
                <Anchor
                  href={link}
                  label={
                    <FormattedText
                      id="requests.download"
                      defaultMessage="Download"
                      color="light-1"
                    />
                  }
                />
              }
            />
          </Box>
        </Box>
      )}
    </Box>
  );
}

RequestData.defaultProps = {
  address: null,
  link: null,
  error: null,
  email: null,
  phone: null,
  status: null,
  action: null,
};

RequestData.propTypes = {
  address: PropTypes.string,
  link: PropTypes.string,
  error: PropTypes.string,
  email: PropTypes.string,
  phone: PropTypes.string,
  status: PropTypes.string,
  action: PropTypes.string,
};
