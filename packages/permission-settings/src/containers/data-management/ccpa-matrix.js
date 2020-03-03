import React, {useEffect} from 'react';
import {withRouter} from 'react-router';
import Back from '@datawallet/ui/components/back';
import CcpaMatrix from '@datawallet/ui/screens/data-management/ccpa-matrix';

import Matrix from '../../state/matrix';

function CcpaMatrixContainer() {
  const {
    matrix,
    fetchMatrix,
    exporting,
    exportMatrix,
    fetching,
  } = Matrix.useContainer();

  useEffect(() => {
    fetchMatrix();
  }, [fetchMatrix]);

  return (
    <>
      <Back url="/data" />
      <CcpaMatrix
        matrix={matrix}
        exportMatrix={exportMatrix}
        exporting={exporting}
        fetching={fetching}
      />
    </>
  );
}

export default withRouter(CcpaMatrixContainer);
