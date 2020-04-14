import React from 'react';
import {Box, Table, TableHeader, TableBody, TableRow, TableCell} from 'grommet';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import Content from '../../../components/dashboard/content';
import RoundedBox from '../../../components/rounded-box';
import Back from '../../../components/back';
import FormattedText from '../../../components/formatted-text';
import Button from '../../../components/button';

import Row from './row';

const StyledTable = styled(Table)`
  ${Row}
  th {
    text-align: left;
    font-weight: 400;
    position: sticky;
    background: ${props => props.theme.global.colors['light-1']};
    /* because border-bottom just disappears??? */
    box-shadow: 0 1px 0 0 ${props => props.theme.global.colors['light-3']};
  }
`;

const headers = [
  {name: 'personal', displayText: 'Categories of Personal Data We Collect'},
  {name: 'sources', displayText: 'Categories of Sources'},
  {name: 'uses', displayText: 'Examples of Uses'},
  {
    name: 'sellers',
    displayText:
      'Categories of Third Parties With Which We May Sell That Information To',
  },
  {
    name: 'sharers',
    displayText:
      'Categories of Third Parties With Which We May Share That Information With',
  },
];

function CcpaMatrixContainer({matrix, exporting, exportMatrix}) {
  return (
    <>
      <Back url="/data" />

      <Content>
        <RoundedBox
          containerBoxStyle={{
            fill: 'horizontal',
            height: `100%`,
          }}
          containerBorder={{fill: true}}
          contentBoxStyle={{fill: true, overflow: 'hidden'}}
          headerPadding={{top: 'medium'}}
          headerRender={() => (
            <Box gap="medium" pad={{horizontal: 'medium'}}>
              <Box direction="row" justify="between" align="center">
                <FormattedText
                  id="matrix.title"
                  defaultMessage="CCPA Data Matrix"
                  size="xxlarge"
                />
                <Button
                  onClick={() => exportMatrix()}
                  disabled={exporting || !matrix}
                  primary
                  label={
                    <FormattedText
                      id="download-report"
                      defaultMessage="Export"
                      color="light-1"
                    />
                  }
                />
              </Box>
            </Box>
          )}
          render={() => (
            <Box overflow="auto">
              <StyledTable>
                <TableHeader>
                  <TableRow>
                    {headers.map(({name, displayText}) => (
                      <TableCell
                        pad="medium"
                        scope="col"
                        border="bottom"
                        verticalAlign="top"
                      >
                        <FormattedText
                          id={`matrix.table.header.${name}`}
                          defaultMessage={displayText}
                          color="dark-2"
                          style={{whiteSpace: 'nowrap'}}
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {matrix.map(row => (
                    <Row {...row} />
                  ))}
                </TableBody>
              </StyledTable>
            </Box>
          )}
        />
      </Content>
    </>
  );
}

CcpaMatrixContainer.propTypes = {
  matrix: PropTypes.arrayOf(PropTypes.any).isRequired,
  exportMatrix: PropTypes.func.isRequired,
  exporting: PropTypes.bool.isRequired,
};

export default CcpaMatrixContainer;
