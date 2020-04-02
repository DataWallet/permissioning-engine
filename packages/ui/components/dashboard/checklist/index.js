import React, {useState, useEffect} from 'react';
import {Box} from 'grommet';
import {CircleInformation} from 'grommet-icons';
import styled from 'styled-components';
import {shape, any, string, func, bool, arrayOf} from 'prop-types';
import RoundedBox from '../../rounded-box';
import {SuccessCheckmark} from '../../data-upload/file-uploaded';
import usePrevious from '../../../hooks/use-previous';
import ChecklistItem from './item';
import Button from '../../button';
import FormattedText from '../../formatted-text';

const InfoBadge = styled(CircleInformation)``;
const StyledBox = styled(Box)`
  position: relative;
  transition: background ease 0.3s;
  box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.16);
  &:hover {
    color: ${props => props.theme.global.colors['dark-1']};
    background: ${props => props.theme.global.colors['light-3']};
  }
  > ${InfoBadge} {
    position: absolute;
    top: -5px;
    right: -10px;
    height: 20px;
    width: 20px;
    border-radius: 100%;
    stroke: ${props => props.theme.global.colors['light-1']};
    path {
      fill: ${props => props.theme.global.colors['status-critical']};
    }
  }
`;
export default function Checklist({items, company, companyApiSettings}) {
  const isChecklistComplete = items.every(({checked}) => checked);
  const wasChecklistComplete = usePrevious(isChecklistComplete);
  const [showChecklist, setShowChecklist] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (wasChecklistComplete === undefined) {
      return;
    }

    if (isChecklistComplete && !wasChecklistComplete) {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 2000);
    }
  }, [isChecklistComplete, wasChecklistComplete]);

  return (
    <Box>
      {items.some(item => !item.checked) && (
        <StyledBox
          background="white"
          round="10px"
          style={{
            position: 'absolute',
            right: '180px',
            top: '7px',
            zIndex: 10,
          }}
        >
          {!showChecklist && <InfoBadge />}
          <Button
            plain
            onClick={() => setShowChecklist(b => !b)}
            label={
              <FormattedText
                id="menu.checklist"
                size="small"
                defaultMessage={`Setup ${items.filter(i => i.checked).length}/${
                  items.length
                }`}
                weight={500}
              />
            }
          />
        </StyledBox>
      )}
      {showChecklist && (
        <Box
          style={{
            position: 'absolute',
            right: '174px',
            top: '80px',
            zIndex: 10,
          }}
        >
          <RoundedBox
            withShadow
            containerBoxStyle={{margin: 0}}
            render={() => {
              if (!company.id || !companyApiSettings) {
                return null;
              }

              if (isChecklistComplete && wasChecklistComplete === undefined) {
                return null;
              }

              if (isChecklistComplete && wasChecklistComplete) {
                if (isAnimating) {
                  return (
                    <Box pad="large">
                      <Box pad="small">
                        <SuccessCheckmark />
                      </Box>
                    </Box>
                  );
                }

                return null;
              }

              return (
                <Box pad="small">
                  {items.map((item, i) => (
                    // eslint-disable-next-line react/no-array-index-key
                    <ChecklistItem key={i} {...item} />
                  ))}
                </Box>
              );
            }}
          />
        </Box>
      )}
    </Box>
  );
}

Checklist.defaultProps = {
  items: [],
};

Checklist.propTypes = {
  items: arrayOf(
    shape({
      textId: string.isRequired,
      textDefault: string.isRequired,
      onClick: func.isRequired,
      checked: bool.isRequired,
    }),
  ),
  company: shape({
    id: string,
  }).isRequired,
  companyApiSettings: any.isRequired, // eslint-disable-line
};
