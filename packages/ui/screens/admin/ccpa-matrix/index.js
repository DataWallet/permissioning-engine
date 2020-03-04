import React from 'react';
import {
  Box,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  Text,
} from 'grommet';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import Content from '../../../components/dashboard/content';
import RoundedBox from '../../../components/rounded-box';
import Back from '../../../components/back';

import FormattedText from '../../../components/formatted-text';
import Button from '../../../components/button';

const StyledRow = styled(TableRow)`
  &:nth-child(odd) {
    background-color: #1233;
  }
  vertical-align: top;
`;

function Row({ccpaPiTag, sources, buyers, shares, useCases}) {
  return (
    <StyledRow>
      <TableCell>
        <Box>
          <strong>{ccpaPiTag}</strong>
        </Box>
      </TableCell>
      {[sources, useCases, buyers, shares].map(data => {
        if (!data || data.length === 0) {
          return <TableCell scope="row" />;
        }

        return (
          <TableCell scope="row">
            <Box style={{whiteSpace: 'nowrap'}}>
              {data.map(item => (
                <Text>- {item}</Text>
              ))}
            </Box>
          </TableCell>
        );
      })}
    </StyledRow>
  );
}

const headers = [
  'Categories of Personal Data We Collect',
  'Categories of Sources',
  'Examples of Uses',
  'Categories of Third Parties With Which We May Sell That Information To',
  'Categories of Third Parties With Which We May Share That Information With',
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
              <Table style={{width: '100%'}}>
                <TableHeader pad="large">
                  <TableRow>
                    {headers.map(h => (
                      <TableCell scope="col" border="bottom">
                        <Box pad="small" style={{whiteSpace: 'nowrap'}}>
                          <strong>{h}</strong>
                        </Box>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {matrix.map(row => (
                    <Row {...row} />
                  ))}
                </TableBody>
              </Table>
            </Box>
          )}
        />
      </Content>
    </>
  );
}

Row.propTypes = {
  ccpaPiTag: PropTypes.string.isRequired,
  sources: PropTypes.arrayOf(PropTypes.any).isRequired,
  buyers: PropTypes.arrayOf(PropTypes.any).isRequired,
  shares: PropTypes.arrayOf(PropTypes.any).isRequired,
  useCases: PropTypes.arrayOf(PropTypes.any).isRequired,
};

CcpaMatrixContainer.propTypes = {
  matrix: PropTypes.arrayOf(PropTypes.any).isRequired,
  exportMatrix: PropTypes.func.isRequired,
  exporting: PropTypes.bool.isRequired,
};

export default CcpaMatrixContainer;
