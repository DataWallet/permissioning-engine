const keys = ['userId', 'createdAt', 'action', 'status', 'updatedAt', 'error'];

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
  const csv = buildCsv(activity);

  const blob = new Blob([csv], {type: 'text/csv'});
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = 'DatawalletActivityDownload.csv';
  a.click();
}
