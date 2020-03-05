import React, {useState, useEffect} from 'react';
import {Box} from 'grommet';
import {shape, any, string, func, bool, arrayOf} from 'prop-types';
import RoundedBox from '../../rounded-box';
import {SuccessCheckmark} from '../../data-upload/file-uploaded';
import usePrevious from '../../../hooks/use-previous';
import ChecklistItem from './item';

export default function Checklist({items, company, companyApiSettings}) {
  const isChecklistComplete = items.every(({checked}) => checked);
  const wasChecklistComplete = usePrevious(isChecklistComplete);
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
    <Box
      style={{
        position: 'absolute',
        right: '24px',
        bottom: '100px',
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
