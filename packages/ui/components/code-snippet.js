import React from 'react';
import styled from 'styled-components';
import {Markdown} from 'grommet';
import {string} from 'prop-types';

const Code = styled(Markdown)`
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
  padding: 8px;

  > code {
    padding: 2px 0 1px;
  }
`;

export default function CodeSnippet({code, ...props}) {
  return <Code {...props}>{code}</Code>;
}

CodeSnippet.propTypes = {
  code: string.isRequired,
};
