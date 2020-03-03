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
import Content from '../../components/permissioning-app/content';
import RoundedBox from '../../components/rounded-box';
import Back from '../../components/back';

import FormattedText from '../../components/formatted-text';
import Button from '../../components/button';

function HeaderCell({text}) {
  return (
    <TableCell scope="col" border="bottom">
      <Box pad="small" style={{whiteSpace: 'nowrap'}}>
        <strong>{text}</strong>
      </Box>
    </TableCell>
  );
}

function ContentCell({data}) {
  if (!data || data.length === 0) {
    return <TableCell />;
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
}

function Row({ccpaPiTag, sources, buyers, shares, useCases, index}) {
  return (
    <TableRow
      style={{
        backgroundColor: index % 2 === 0 ? 'white' : '#1233',
        verticalAlign: 'top',
      }}
    >
      <TableCell>
        <Box>
          <strong>{ccpaPiTag}</strong>
        </Box>
      </TableCell>
      <ContentCell data={sources} />
      <ContentCell data={useCases} />
      <ContentCell data={buyers} />
      <ContentCell data={shares} />
    </TableRow>
  );
}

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
            <Box overflow="scroll">
              <Table>
                <TableHeader pad="large">
                  <TableRow>
                    <HeaderCell text="Categories of Personal Data We Collect" />
                    <HeaderCell text="Categories of Sources" />
                    <HeaderCell text="Examples of Uses" />
                    <HeaderCell text="Categories of Third Parties With Which We May Sell That Information To" />
                    <HeaderCell text="Categories of Third Parties With Which We May Share That Information With" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {matrix.map((row, index) => (
                    <Row {...row} index={index} />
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

CcpaMatrixContainer.propTypes = {
  matrix: PropTypes.arrayOf(PropTypes.any).isRequired,
  exportMatrix: PropTypes.func.isRequired,
  exporting: PropTypes.bool.isRequired,
};

export default CcpaMatrixContainer;
