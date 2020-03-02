import React, {useEffect} from 'react';
import {withRouter} from 'react-router';
import {
  Box,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  Text,
} from 'grommet';
import Content from '@datawallet/ui/components/permissioning-app/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Back from '@datawallet/ui/components/back';

import FormattedText from '@datawallet/ui/components/formatted-text';
import Button from '@datawallet/ui/components/button';

import Matrix from '../../state/matrix';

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

function Row({
  title,
  columns: {
    sources,
    categories: {buyers, shares},
    useCases,
  },
  index,
}) {
  return (
    <TableRow
      style={{
        backgroundColor: index % 2 === 0 ? 'white' : '#1233',
        verticalAlign: 'top',
      }}
    >
      <TableCell>
        <Box>
          <strong>{title}</strong>
        </Box>
      </TableCell>
      <ContentCell data={sources} />
      <ContentCell data={useCases} />
      <ContentCell data={buyers} />
      <ContentCell data={shares} />
    </TableRow>
  );
}

function CcpaMatrixContainer() {
  const {matrix, fetchMatrix, exporting, exportMatrix} = Matrix.useContainer();

  useEffect(() => {
    fetchMatrix();
  }, [fetchMatrix]);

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
                  {Object.keys(matrix).map((ccpaPiTag, index) => {
                    return (
                      <Row
                        title={ccpaPiTag}
                        columns={matrix[ccpaPiTag]}
                        index={index}
                      />
                    );
                  })}
                </TableBody>
              </Table>
            </Box>
          )}
        />
      </Content>
    </>
  );
}

export default withRouter(CcpaMatrixContainer);
