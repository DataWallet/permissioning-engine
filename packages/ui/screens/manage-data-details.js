import React, {useState, useEffect, useRef} from 'react';
import styled from 'styled-components';
import {arrayOf, shape, string, number, func} from 'prop-types';
import {Box, Button, Markdown} from 'grommet';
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
import ConfirmModal from '../modals/confirm';

const BackBox = styled.div`
  position: absolute;
  top: 30px;
  left: 30px;
  @media only screen and (max-width: 576px) {
    top: 12px;
    left: 9px;
  }
`;

export function ManageDataDetailsPlaceholder({
  placeholderCount,
  onBackButtonClick,
}) {
  const gap = 18;
  const titleLineHeight = 30;
  const subtitleLineHeight = 18;
  const items = new Array(placeholderCount).fill(0).map((_, i) => i);
  const controls = useAnimation();
  useEffect(() => {
    controls.start(i => ({
      opacity: 1,
      x: 0,
      transition: {delay: i * 0.3},
    }));
  }, [controls]);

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
      <RoundedBox
        render={() => (
          <Box pad="large" width="100vw">
            <ContentLoader
              height={titleLineHeight + gap * 3 + subtitleLineHeight * 2}
              width={620}
            >
              <rect
                x="0"
                y="0"
                rx="6"
                ry="6"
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
                y={subtitleLineHeight + titleLineHeight + gap * 1.5}
                rx="4"
                ry="4"
                width="600"
                height={subtitleLineHeight}
              />
              <rect
                x="0"
                y={subtitleLineHeight * 2 + titleLineHeight + gap * 2}
                rx="4"
                ry="4"
                width="150"
                height={subtitleLineHeight}
              />
            </ContentLoader>
          </Box>
        )}
      />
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
  const highlightedUseCaseElement = useRef(null);
  const [useCaseModal, setUseCaseModal] = useState(null);

  useEffect(() => {
    if (!highlightedUseCaseElement.current) {
      return;
    }

    highlightedUseCaseElement.current.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });
  }, []);

  return (
    <>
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
          containerBorder={{width: '100%'}}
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
          {useCases.map(useCase => (
            <RoundedBox
              key={useCase.id}
              ref={
                highlightedUseCaseId === useCase.id
                  ? highlightedUseCaseElement
                  : undefined
              }
              containerBorder={{
                border: {
                  color: 'primary',
                  style:
                    highlightedUseCaseId === useCase.id ? 'solid' : 'hidden',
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
                  handleToggleChange={() =>
                    useCase.optedIn
                      ? onToggle(useCase)
                      : setUseCaseModal(useCase)
                  }
                  txDetailsParams={useCase.txDetailsParams}
                  required={useCase.required}
                  warning={useCase.warning}
                />
              )}
            />
          ))}
        </Box>
      </Content>
      {useCaseModal && (
        <ConfirmModal
          confirmText="Opt-in"
          cancelText="Nevermind"
          onDismiss={() => setUseCaseModal(null)}
          onConfirm={() => {
            onToggle(useCaseModal);
            setUseCaseModal(null);
          }}
          renderHeader={() => (
            <FormattedText
              size="xlarge"
              weight="500"
              margin={{bottom: 'small'}}
              id="member-removal-modal-header"
              defaultMessage="Important information"
            />
          )}
          renderBody={() => (
            <FormattedText
              id="member-removal-modal-body"
              defaultMessage={`You're about to **allow** us to use your data for ${useCaseModal.name}`}
              as={Markdown}
            />
          )}
        />
      )}
    </>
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
