import React, {useEffect} from 'react';
import PropTypes from 'prop-types';
import {motion, AnimatePresence} from 'framer-motion';
import styled from 'styled-components';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';
import Button from './button';

const colors = {
  SUCCESS: '#2a742a',
  ALERT: 'deleted',
  DETAIL: 'edited',
};

const DEFAULT_TIMEOUT = 5000;
const Container = styled(Box)`
  position: fixed;
  right: 0;
  top: 65px;
`;

const Item = styled(Box)`
  margin: 10px;
  position: relative;
  border-radius: 10px;
`;

export default function Notification({onDismiss, notifications}) {
  useEffect(() => {
    const dismiss = setTimeout(() => {
      onDismiss({index: 0});
    }, DEFAULT_TIMEOUT);
    return () => clearTimeout(dismiss);
  }, [notifications, onDismiss]);
  return (
    <Container>
      <AnimatePresence initial={false}>
        {notifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            positionTransition
            initial={{opacity: 0, y: 50, scale: 0.3}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, scale: 0.5, transition: {duration: 0.2}}}
          >
            <Item
              type={notification.type}
              background={colors[notification.type]}
            >
              <Box justify="between" direction="row">
                <Box pad={{horizontal: 'medium', vertical: 'medium'}}>
                  <Text weight={500} color="light-1">
                    {notification.message}
                  </Text>
                </Box>
                <Box pad={{top: 'xsmall'}}>
                  <Button
                    onClick={() => onDismiss({index})}
                    icon={<Close size="small" color="light-1" />}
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
      message: PropTypes.string,
      type: PropTypes.string,
    }),
  ),
};
