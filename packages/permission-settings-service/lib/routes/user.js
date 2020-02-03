import {getPrivateKey, handleUserLogin} from '../services/user';

// eslint-disable-next-line import/prefer-default-export
export const routes = {
  'POST /login': async (req, res) => {
    const {
      user: {userId, companyId, email},
      traceId,
    } = req;

    const user = await handleUserLogin({
      userId,
      companyId,
      email,
      traceId,
    });

    res.json(user);
  },
  'GET /private_key': async (req, res) => {
    const {userId} = req.user;

    const privKey = await getPrivateKey({userId});

    res.json(privKey);
  },
};
