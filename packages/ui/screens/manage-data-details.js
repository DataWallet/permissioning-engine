import React, {useEffect} from 'react';
import styled from 'styled-components';
import {arrayOf, shape, string, number} from 'prop-types';
import {Box} from 'grommet';
import {LinkPrevious} from 'grommet-icons';
import {Link} from 'react-router-dom';
import ContentLoader from 'react-content-loader';

import {motion, useAnimation} from 'framer-motion';
import Content from '../components/permissioning-app/content';
import PermissionContainer from '../components/permissioning-app/permission-container';
import PermissionItem, {
  PermissionItemPlaceholder,
} from '../components/permissioning-app/permission-item';
import FormattedText from '../components/formatted-text';

const BackBox = styled.div`
  position: absolute;
  top: 0;
  left: -42px;
`;

export function ManageDataDetailsPlaceholder({placeholderCount}) {
  const gap = 18;
  const titleLineHeight = 44;
  const subtitleLineHeight = 24;
  const items = new Array(placeholderCount).fill(0).map((_, i) => i);
  const controls = useAnimation();
  useEffect(() => {
    controls.start(i => ({
      opacity: 1,
      x: 0,
      transition: {delay: i * 0.3},
    }));
  }, []);

  return (
    <Content>
      <BackBox>
        <Link to="/data">
          <Box
            background="#e0e0e0"
            round="large"
            pad={{horizontal: 'small', vertical: 'small'}}
          >
            <LinkPrevious size="medium" color="disabled" />
          </Box>
        </Link>
      </BackBox>
      <Box pad={{horizontal: 'large', bottom: '50px'}} width="100vw">
        <ContentLoader
          height={titleLineHeight + gap * 2 + subtitleLineHeight * 2}
          width={620}
        >
          <rect
            x="0"
            y="0"
            rx="8"
            ry="8"
            width="285"
            height={titleLineHeight}
          />
          <rect
            x="0"
            y={titleLineHeight + gap}
            rx="4"
            ry="4"
            width="620"
            height={subtitleLineHeight}
          />
          <rect
            x="0"
            y={subtitleLineHeight + titleLineHeight + gap * 1.75}
            rx="4"
            ry="4"
            width="620"
            height={subtitleLineHeight}
          />
        </ContentLoader>
      </Box>
      <Box gap="medium">
        {items.map(i => (
          <motion.div
            // eslint-disable-next-line react/no-array-index-key
            key={i}
            custom={i}
            animate={controls}
            initial={{
              opacity: 0,
              x: -100,
            }}
          >
            <PermissionContainer render={() => <PermissionItemPlaceholder />} />
          </motion.div>
        ))}
      </Box>
    </Content>
  );
}

ManageDataDetailsPlaceholder.defaultProps = {
  placeholderCount: 3,
};

ManageDataDetailsPlaceholder.propTypes = {
  placeholderCount: number,
};

export default function ManageDataDetails({items, title, subtitle}) {
  return (
    <Content>
      <BackBox>
        <Link to="/data">
          <Box
            background="light-1"
            round="large"
            pad={{horizontal: 'small', vertical: 'small'}}
          >
            <LinkPrevious size="medium" color="dark-1" />
          </Box>
        </Link>
      </BackBox>
      <Box pad={{horizontal: 'large', bottom: '50px'}} gap="medium">
        <FormattedText id={title} size="38px" />
        <FormattedText id={subtitle} size="21px" />
      </Box>
      <Box gap="medium">
        {items.map((item, i) => (
          <PermissionContainer
            key={i} // eslint-disable-line react/no-array-index-key
            render={() => (
              <PermissionItem
                name={item.name}
                shortDescription={item.shortDescription}
                description={item.description}
                data={item.data}
                selected
                handleToggleChange={item.handleToggleChange}
              />
            )}
          />
        ))}
      </Box>
    </Content>
  );
}

ManageDataDetails.propTypes = {
  title: string.isRequired,
  subtitle: string.isRequired,
  items: arrayOf(shape(PermissionItem.propTypes)).isRequired,
};
