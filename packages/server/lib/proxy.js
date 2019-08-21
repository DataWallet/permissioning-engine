import http from 'http';
import {parse} from 'url';

import debug from 'debug';

const log = debug('server:proxy');

export default function proxyRequest(clientReq, clientRes, url) {
  const {hostname, port} = parse(url);
  const options = {
    hostname,
    port,
    path: clientReq.path,
    method: clientReq.method,
    headers: clientReq.headers,
  };
  const proxy = http.request(options, proxyRes => {
    clientRes.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(
      clientRes,
      {end: true},
    );
  });
  clientReq.pipe(
    proxy,
    {end: true},
  );
  proxy.on('error', e => {
    clientRes.status(500).end();
    proxy.end();
    log(e);
  });
}
