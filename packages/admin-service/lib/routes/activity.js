import {Router} from 'express';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {
  getUserActivity,
  getTotalForFilters,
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
    const {limit, page, userId, ...filters} = req.query;

    const [total, allActivity] = await Promise.all([
      getTotalForFilters({
        companyId,
        userId,
        filters,
      }),
      getUserActivity({
        companyId,
        limit,
        page,
        userId,
        filters,
        sort: 'updated_at ASC',
      }),
    ]);

    res.json({
      data: allActivity,
      total,
    });
  })
  .get('/latest', async (req, res) => {
    const {
      user: {companyId},
    } = req;
    const latestActivity = await getUserActivity({
      companyId,
      limit: 5,
      page: 0,
      sort: 'created_at DESC',
      filters: {},
    });
    res.json(latestActivity);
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
  .get('/incoming_requests_timeline', async (req, res) => {
    const {
      user: {companyId},
      query: {from},
    } = req;
    const requests = await getIncomingRequestsTimeline({
      companyId,
      from: from ? new Date(Number(from)) : undefined,
    });
    res.json(requests);
  })
  .get('/resolved_requests_timeline/', async (req, res) => {
    const {
      user: {companyId},
      query: {from},
    } = req;

    const requests = await getResolvedRequestsTimeline({
      companyId,
      from: from ? new Date(Number(from)) : undefined,
    });
    res.json(requests);
  });

export default router;
