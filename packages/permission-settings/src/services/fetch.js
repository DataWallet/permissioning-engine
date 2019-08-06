export default function fetch(url, args) {
  return window.fetch(`${process.env.API_URL}/${url}`, args);
}
