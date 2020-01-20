const keys = [
  'requestId',
  'userId',
  'externalId',
  'createdAt',
  'updatedAt',
  'action',
  'status',
  'error',
  'txHash',
];

const buildCsv = activity => {
  const headers = keys.map(a => `"${a}"`).join(',');
  const getValues = record =>
    keys.map(h => {
      if (Array.isArray(record[h]) && record[h].length === 0) {
        return null;
      }

      return record[h] ? JSON.stringify(record[h]) : null;
    });

  const csv = activity.reduce((accum, cur) => {
    return `${accum}
${getValues(cur)}`;
  }, headers);
  return csv;
};

export default function createActivityDownload(activity) {
  let csv = buildCsv(activity);
  // Append the BOM mark at the beginning of the file, otherwise
  // Excel won't show Unicode correctly. The actual BOM mark will be EF BB BF,
  // see https://stackoverflow.com/a/27975629/6269864 for details.
  csv = `\ufeff${csv}`;

  const blob = new Blob([csv], {type: 'text/csv'});
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = 'DatawalletActivityDownload.csv';
  a.style.display = 'none !important';
  document.body.appendChild(a);
  a.click();
  URL.revokeObjectURL(objectUrl);
  a.remove();
}
