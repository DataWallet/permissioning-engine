import debug from 'debug';

const log = debug('dashboard-server:salesforce');

export function unwrapOBM(body) {
  try {
    const result =
      body['soapenv:envelope']['soapenv:body'][0].notifications[0]
        .notification[0].sobject[0];

    return {
      id: result['sf:id'][0],
      subject: result['sf:subject'][0],
      status: result['sf:status'][0],
      description: result['sf:description'][0],
    };
  } catch (e) {
    log('Could not parse OBM XML', e);
  }

  return null;
}

export function writeACK(value) {
  return `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:out="http://soap.sforce.com/2005/09/outbound">
      <soapenv:Header/>
      <soapenv:Body>
        <out:notificationsResponse>
          <out:Ack>${value}</out:Ack>
        </out:notificationsResponse>
      </soapenv:Body>
    </soapenv:Envelope>
  `;
}
