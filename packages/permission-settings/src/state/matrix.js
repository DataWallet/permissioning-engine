import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import createCsvDownload from '@datawallet/common/browser/create-csv-download';
import User from './user';

const keys = [
  'ccpaPiTag',
  'sources',
  'useCases',
  'thirdPartyBuyers',
  'thirdPartySharers',
];

const buildCsv = matrix => {
  const headerRow = keys.join(',');
  const rows = Object.entries(matrix).map(
    ([tag, {sources, useCases, categories}]) => {
      return [
        tag,
        `"${sources.join(',')}"`,
        `"${useCases.join(',')}"`,
        `"${categories.buyers.join(',')}"`,
        `"${categories.shares.join(',')}"`,
      ].join(',');
    },
  );

  return [headerRow, ...rows].join('\n');
};

export function useMatrix() {
  const {fetch} = User.useContainer();
  const [matrix, setMatrix] = useState([]);
  const [fetching, setFetching] = useState(false);
  const [exporting, setExporting] = useState(false);

  const fetchMatrix = useCallback(async () => {
    setFetching(true);
    const response = await fetch(`ccpa/matrix`);
    if (response.ok) {
      const result = await response.json();
      setFetching(false);
      setMatrix(result);
    } else {
      const errResponse = await response.json();
      throw new Error(errResponse.error);
    }
  }, [fetch]);

  const exportMatrix = useCallback(async () => {
    setExporting(true);

    try {
      const csv = buildCsv(matrix);
      createCsvDownload('CCPAMatrix.csv', csv);
    } catch (e) {
      throw new Error(e.message);
    } finally {
      setExporting(false);
    }
  }, [matrix]);

  return {
    matrix,
    fetchMatrix,
    fetching,
    exporting,
    exportMatrix,
  };
}

const Matrix = createContainer(useMatrix);
export default Matrix;
