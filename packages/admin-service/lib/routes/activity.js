import {Router} from 'express';
import jwtAuthenticate from '../utils/jwt-authenticate';
import {
  getUserActivity,
  getOpenRequests,
  getAverageResolutionTime,
  getIncomingRequestsTimeline,
  getResolvedRequestsTimeline,
} from '../models/user-activity';

const router = Router();

router
  .use(jwtAuthenticate)
  .get('/', async (req, res) => {
    const {
      user: {companyId},
    } = req;
    const {limit, page, userId, sort, desc} = req.query;
    const allActivity = await getUserActivity({
      companyId,
      limit,
      page,
      userId,
      sort,
      desc: desc === 'true',
    });
    res.json(allActivity);
  })
  .get('/due_request_counts', async (req, res) => {
    const {
      user: {companyId},
    } = req;
    const requests = await getOpenRequests({companyId});
    res.json(requests);
  })
  .get('/average_resolve_time', async (req, res) => {
    const {
      user: {companyId},
    } = req;
    const averageResolveTime = await getAverageResolutionTime({companyId});
    res.json(averageResolveTime);
  })
  .get('/incoming_requests_timeline/:type', async (req, res) => {
    const {
      user: {companyId},
      params: {type},
      query: {from},
    } = req;
    const requests = await getIncomingRequestsTimeline({
      companyId,
      type,
      from: from ? new Date(Number(from)) : undefined,
    });
    res.json(requests);
  })
  .get('/resolved_requests_timeline/:type', async (req, res) => {
    const {
      user: {companyId},
      params: {type},
      query: {from},
    } = req;

    const requests = await getResolvedRequestsTimeline({
      companyId,
      type,
      from: from ? new Date(Number(from)) : undefined,
    });
    res.json(requests);
  });

export default router;
