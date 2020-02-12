import React, {useRef, useEffect, useState, forwardRef} from 'react';
import styled from 'styled-components';
import {Button, Markdown, Stack, Text, Box} from 'grommet';
import {string, bool} from 'prop-types';
import copyToClipboard from 'copy-to-clipboard';
import {Clone} from 'grommet-icons';

const Wrapper = styled.div`
  position: relative;

  button {
    position: absolute;
    right: 14px;
    bottom: 4px;
    svg {
      transition: opacity ease 0.2s;
      opacity: 0.5;
    }
    &:hover svg {
      opacity: 1;
    }
  }
`;

const Pre = styled.div`
  padding: 2px 3px 1px;
  background-color: ${props => props.theme.global.colors['light-3']};
  color: ${props => props.theme.global.colors['neutral-4']};
  font-family: 'GT-America-Mono', Monaco, Menlo, Consolas, Courier New,
    monospace !important;
  font-size: 13.5px;
  line-height: 1.50001;
  font-variant-ligatures: none;
  white-space: pre-wrap;
  word-wrap: break-word;
  word-break: normal;
  -webkit-tab-size: 4;
  -moz-tab-size: 4;
  -o-tab-size: 4;
  tab-size: 4;
  border: 1px solid ${props => props.theme.global.colors['light-2']};
  border-radius: 3px;
  padding: ${props => (props.clipboard ? `8px 8px 32px 8px` : `8px`)};

  > code {
    padding: 2px 0 1px;
  }

  &:is(a):hover,
  > a:hover {
    color: ${props => props.theme.global.colors.primary};
    text-decoration: underline;
  }
`;

const transitionSpeed = 300;
const Tooltip = styled(Box).attrs(({visible, hidden}) => ({
  style: {
    opacity: visible ? 1 : 0,
    transform: visible
      ? `translate3d(13px, -30px, 0)`
      : `translate3d(13px, ${hidden ? '-60px' : 0}, 0)`,
  },
}))`
  transition: all ease ${transitionSpeed / 1000}s;
`;

const WithRefCloneIcon = forwardRef((props, ref) => (
  <div ref={ref}>
    <Clone {...props} />
  </div>
));

const Code = Pre.withComponent(Markdown);

export function HighlightedCodeSnippet({code, clipboard, ...props}) {
  const codeRef = useRef(null);
  const [showTooltip, setShowTooltip] = useState(-1);

  useEffect(() => {
    if (showTooltip === 0) {
      const timeout = setTimeout(() => setShowTooltip(1), 1000);
      return () => clearTimeout(timeout);
    }
    if (showTooltip === 1) {
      const timeout = setTimeout(() => setShowTooltip(-1), transitionSpeed);
      return () => clearTimeout(timeout);
    }
    return undefined;
  }, [showTooltip]);

  useEffect(() => {
    if (!codeRef.current) {
      return;
    }
    codeRef.current.innerHTML = code;
  });

  return (
    <Wrapper>
      <Pre {...props} ref={codeRef} clipboard={clipboard} />
      <Button
        plain
        label={
          <Stack anchor="top-right">
            <WithRefCloneIcon size="medium" color="dark-1" />

            <Tooltip
              visible={showTooltip === 0}
              hidden={showTooltip === 1}
              pad={{horizontal: 'small'}}
              round="xxsmall"
              background="dark-1"
            >
              <Text color="white">Copied!</Text>
            </Tooltip>
          </Stack>
        }
        onClick={e => {
          e.stopPropagation();
          setShowTooltip(0);
          copyToClipboard(codeRef.current.textContent);
        }}
      />
    </Wrapper>
  );
}

HighlightedCodeSnippet.defaultProps = {
  clipboard: false,
};

HighlightedCodeSnippet.propTypes = {
  code: string.isRequired,
  clipboard: bool,
};

export default function CodeSnippet({code, ...props}) {
  return <Code {...props}>{code}</Code>;
}

CodeSnippet.propTypes = {
  code: string.isRequired,
};
