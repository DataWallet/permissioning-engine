import {getDataPointGroups} from '../models/data-point-group';

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'GET /': async (req, res) => {
    const {companyId, userId} = req.user;

    const response = await getDataPointGroups({companyId, userId});

    res.json(response);
  },
};
