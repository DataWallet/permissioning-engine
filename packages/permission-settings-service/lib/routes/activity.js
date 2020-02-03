import {getUserActivity} from '../services/activity';

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'GET /:user': async (req, res) => {
    const userId = req.params.user;

    const json = await getUserActivity({userId});

    return res.json(json);
  },
};
