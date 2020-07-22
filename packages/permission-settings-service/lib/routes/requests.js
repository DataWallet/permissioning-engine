import {getRequests, createRequestAndCosmosAction} from '../services/requests';

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'GET /:user': async (req, res) => {
    const {userId} = req.user;

    const requests = await getRequests({userId});

    res.json(requests);
  },
  'POST /:user': async (req, res) => {
    const {user: userId} = req.params;
    const {companyId} = req.user;
    const {dataPointGroupIds, action, rectify} = req.body;

    await createRequestAndCosmosAction({
      traceId: req.traceId,
      userId,
      companyId,
      dataPointGroupIds: dataPointGroupIds || [],
      action,
      rectify,
    });

    res.status(201).send();
  },
};
