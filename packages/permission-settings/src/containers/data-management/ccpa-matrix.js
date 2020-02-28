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

function CcpaMatrixContainer() {
  const {matrix, fetchMatrix} = Matrix.useContainer();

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
            height: `calc(100% - 64px)`,
          }}
          containerBorder={{fill: true}}
          contentBoxStyle={{fill: true, overflow: 'hidden'}}
          headerPadding={{top: 'medium'}}
          headerRender={() => (
            <Box gap="medium" pad={{horizontal: 'medium'}}>
              <Box direction="row" justify="between" align="center">
                <FormattedText
                  id="activity.title"
                  defaultMessage="Requests"
                  size="xxlarge"
                />
                <Button
                  onClick={() => {}}
                  disabled={false}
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
                <TableHeader>
                  <TableRow>
                    <TableCell scope="col" border="bottom">
                      Categories of Personal Data We Collect
                    </TableCell>
                    <TableCell scope="col" border="bottom">
                      Categories of Sources
                    </TableCell>
                    <TableCell scope="col" border="bottom">
                      Examples of Uses
                    </TableCell>
                    <TableCell scope="col" border="bottom">
                      Categories of Third Parties With Which We May Share That
                      Information
                    </TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.keys(matrix).map(ccpaPiTag => {
                    return (
                      <TableRow>
                        <TableCell scope="row">
                          <strong>{ccpaPiTag}</strong>
                        </TableCell>
                        <TableCell>
                          {matrix[ccpaPiTag].dataSources.map(ds => (
                            <Text>- {ds.name}</Text>
                          ))}
                        </TableCell>
                        <TableCell>
                          {matrix[ccpaPiTag].useCases.map(ds => (
                            <Text>- {ds.name}</Text>
                          ))}
                        </TableCell>
                        <TableCell>
                          {matrix[ccpaPiTag].businessCategories.map(ds => (
                            <Text>- {ds.name}</Text>
                          ))}
                        </TableCell>
                      </TableRow>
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
