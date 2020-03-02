export default function createCsvDownload(name, csv) {
  // Append the BOM mark at the beginning of the file, otherwise
  // Excel won't show Unicode correctly. The actual BOM mark will be EF BB BF,
  // see https://stackoverflow.com/a/27975629/6269864 for details.
  csv = `\ufeff${csv}`; // eslint-disable-line

  const blob = new Blob([csv], {type: 'text/csv'});
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = name;
  a.style.display = 'none !important';
  document.body.appendChild(a);
  a.click();
  URL.revokeObjectURL(objectUrl);
  a.remove();
}
