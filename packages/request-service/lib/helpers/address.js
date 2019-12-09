export default function isAddress(address) {
  return (
    address &&
    Boolean(address.line1) &&
    Boolean(address.state) &&
    Boolean(address.zip)
  );
}
