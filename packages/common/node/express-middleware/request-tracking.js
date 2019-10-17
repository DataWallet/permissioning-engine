import {v4 as uuid} from 'uuid';

function newId() {
  return uuid().replace(/-/g, '');
}

export default function requestTracing() {
  return function extractTracingHeader(req, res, next) {
    if (req.traceId) {
      next();
      return;
    }

    const awsTraceIdHeader = req.headers['X-Amzn-Trace-Id'];

    if (!awsTraceIdHeader) {
      req.traceId = newId();
      next();
      return;
    }

    const fields = awsTraceIdHeader.split(';').reduce((acc, fieldStr) => {
      const [k, v] = fieldStr.split('=');
      const [version, time, id] = v.split('-');
      return {
        ...acc,
        [k]: {version, time, id},
      };
    }, {});

    if (!fields.Root || !fields.Root.id) {
      req.traceId = newId();
      next();
      return;
    }

    req.traceId = fields.Root.id;
    next();
  };
}
