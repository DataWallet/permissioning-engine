import React, {useEffect, useRef} from 'react';
import styled from 'styled-components';
import {arrayOf, shape, string, number, func} from 'prop-types';
import {Box, Button} from 'grommet';
import {LinkPrevious} from 'grommet-icons';
import ContentLoader from 'react-content-loader';
import omit from 'lodash/omit';

import {motion, useAnimation} from 'framer-motion';
import RoundedBox from '../components/rounded-box';
import Content from '../components/permissioning-app/content';
import UseCase, {
  UseCasePlaceholder,
} from '../components/permissioning-app/use-case';
import FormattedText from '../components/formatted-text';

const BackBox = styled.div`
  position: absolute;
  top: 30px;
  left: 30px;
`;

export function ManageDataDetailsPlaceholder({placeholderCount, onBackButtonClick}) {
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
        <Button plain onClick={onBackButtonClick}>
          <Box
            background="dark-4"
            round="large"
            pad={{horizontal: 'small', vertical: 'small'}}
          >
            <LinkPrevious size="medium" color="disabled" />
          </Box>
        </Button>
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
            <RoundedBox render={() => <UseCasePlaceholder />} />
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
  onBackButtonClick: func.isRequired,
  placeholderCount: number,
};

export default function ManageDataDetails({
  highlightedUseCaseId,
  onToggle,
  subtitle,
  title,
  useCases,
  onBackButtonClick,
}) {
  const highlightedUseCaseElement = useRef(useCases.map(() => React.createRef()));
  useEffect(() => {
    if (!highlightedUseCaseId) {
      return;
    }

    const idx = useCases.findIndex((useCase) => useCase.id === highlightedUseCaseId)
    if (idx === -1) {
      return;
    }

    if (!highlightedUseCaseElement.current[idx].current) {
      return;
    }

    highlightedUseCaseElement.current[idx].current.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });
  }, []);

  return (
    <Content>
      <BackBox>
        <Button plain onClick={onBackButtonClick}>
          <Box
            background="light-1"
            round="large"
            pad={{horizontal: 'small', vertical: 'small'}}
          >
            <LinkPrevious size="medium" color="dark-1" />
          </Box>
        </Button>
      </BackBox>
      <RoundedBox
        render={() => (
          <Box pad={{horizontal: 'large', vertical: 'large'}}>
            <FormattedText
              id={title}
              size="xxlarge"
              weight={500}
              margin={{bottom: 'xsmall'}}
            />
            <FormattedText
              id={subtitle}
              size="large"
              weight={400}
              color="dark-2"
            />
          </Box>
        )}
      />
      <Box gap="medium">
        {useCases.map((useCase, i) => (
          <RoundedBox
            key={useCase.id}
            ref={highlightedUseCaseElement.current[i]}
            containerBorder={{
              border: {
                color: 'primary',
                style: highlightedUseCaseId === useCase.id ? 'solid' : 'hidden',
              },
            }}
            render={() => (
              <UseCase
                name={useCase.name}
                shortDescription={useCase.shortDescription}
                description={useCase.longDescription}
                dataPointGroups={useCase.dataPointGroups}
                optedIn={useCase.optedIn}
                fetching={useCase.fetching}
                handleToggleChange={() => onToggle(useCase)}
                txDetailsParams={useCase.txDetailsParams}
              />
            )}
          />
        ))}
      </Box>
    </Content>
  );
}

ManageDataDetails.defaultProps = {
  highlightedUseCaseId: '',
};

ManageDataDetails.propTypes = {
  title: string.isRequired,
  subtitle: string.isRequired,
  useCases: arrayOf(shape(omit(UseCase.propTypes, 'handleToggleChange')))
    .isRequired,
  onToggle: func.isRequired,
  highlightedUseCaseId: string,
  onBackButtonClick: func.isRequired,
};
