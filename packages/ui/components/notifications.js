import React, {useEffect} from 'react';
import PropTypes from 'prop-types';
import {motion, AnimatePresence} from 'framer-motion';
import styled from 'styled-components';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';
import Button from './button';

const colors = {
  SUCCESS: '#2a742a',
  ALERT: '#ca5055',
  DETAIL: '#2a742a',
};

const DEFAULT_TIMEOUT = 5000;
const Container = styled(Box)`
  position: fixed;
  z-index: 100;
  right: 0;
  top: 65px;
  min-width: 22em;
  max-width: 24em;
`;

const Item = styled(Box)`
  margin: 10px;
  position: relative;
  border-radius: 10px;
`;

export default function Notification({onDismiss, notifications}) {
  useEffect(() => {
    if (notifications.length === 0) {
      return;
    }

    const dismiss = setTimeout(() => onDismiss({index: 0}), DEFAULT_TIMEOUT);
    // eslint-disable-next-line consistent-return
    return () => clearTimeout(dismiss);
  }, [notifications.length, onDismiss]);

  return (
    <Container>
      <AnimatePresence initial={false}>
        {notifications.map(({id, type = 'SUCCESS', icon, message}, index) => (
          <motion.div
            key={id}
            positionTransition
            initial={{opacity: 0, y: 50, scale: 0.3}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, scale: 0.5, transition: {duration: 0.2}}}
          >
            <Item type={type} background={colors[type]}>
              <Box direction="row" justify="between">
                {icon && (
                  <Box pad={{vertical: 'medium', left: 'small'}}>{icon}</Box>
                )}
                <Box pad={{vertical: 'medium', left: 'small'}}>
                  {typeof message === 'string' ? (
                    <Text weight={500} color="light-1">
                      {message}
                    </Text>
                  ) : (
                    message
                  )}
                </Box>
                <Box pad={{top: 'xsmall', horizontal: 'small'}}>
                  <Button
                    onClick={() => onDismiss({index})}
                    icon={<Close size="small" color="light-1" />}
                    pad={{}}
                    plain
                  />
                </Box>
              </Box>
            </Item>
          </motion.div>
        ))}
      </AnimatePresence>
    </Container>
  );
}

Notification.defaultProps = {
  notifications: [],
};

Notification.propTypes = {
  onDismiss: PropTypes.func.isRequired,
  notifications: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      message: PropTypes.node,
      type: PropTypes.string,
      icon: PropTypes.node,
    }),
  ),
};
