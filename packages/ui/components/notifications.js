import React, {useEffect} from 'react';
import * as R from 'ramda';
import PropTypes from 'prop-types';
import {motion, AnimatePresence} from 'framer-motion';
import styled from 'styled-components';
import {Box, Text, Grommet, Button} from 'grommet';

const DEFAULT_TIMEOUT = 5000;
const Container = styled(Box)`
  position: fixed;
  z-index: 100;
  right: 16px;
  bottom: 24px;
`;

const Item = styled(Box)`
  margin: 16px;
  height: 50px;
  min-width: 292px;
  position: relative;
  border-radius: 10px;
  box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.16);
`;

export default function Notification({theme, onDismiss, notifications}) {
  useEffect(() => {
    if (notifications.length === 0) {
      return;
    }

    const dismiss = setTimeout(() => onDismiss({index: 0}), DEFAULT_TIMEOUT);
    // eslint-disable-next-line consistent-return
    return () => clearTimeout(dismiss);
  }, [notifications.length, onDismiss]);

  return (
    <Grommet theme={theme}>
      <Container>
        <AnimatePresence initial={false}>
          {R.reverse(notifications).map(({id, message}, reversedIndex) => (
            <motion.div
              key={id}
              positionTransition
              initial={{opacity: 0, y: -50, scale: 0.3}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, scale: 0.5, transition: {duration: 0.2}}}
            >
              <Item
                background="dark-2"
                direction="row"
                justify="between"
                align="center"
                pad={{horizontal: 'medium'}}
                gap="large"
              >
                <Box>
                  {typeof message === 'string' ? (
                    <Text color="light-1" size="small">
                      {message}
                    </Text>
                  ) : (
                    message
                  )}
                </Box>
                <Button
                  onClick={() =>
                    onDismiss({index: notifications.length - 1 - reversedIndex})
                  }
                  pad={{
                    left: 'large',
                    vertical: 0,
                  }}
                  style={{
                    lineHeight: '20px',
                  }}
                  plain
                  label={
                    <Text weight={500} color="light-4" size="small">
                      Dismiss
                    </Text>
                  }
                />
              </Item>
            </motion.div>
          ))}
        </AnimatePresence>
      </Container>
    </Grommet>
  );
}

Notification.defaultProps = {
  notifications: [],
};

Notification.propTypes = {
  theme: PropTypes.any, // eslint-disable-line
  onDismiss: PropTypes.func.isRequired,
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      message: PropTypes.node,
    }),
  ),
};
