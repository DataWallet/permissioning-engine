import {getUser, updateUser, CONFIRMED} from '../helpers/user';

export default async function confirm(req, res) {
  const {id, code} = req.body;

  const user = await getUser(id);

  try {
    if (user.code !== code) {
      throw new Error('The given code was incorrect');
    }

    // @TODO: send the form data to someone

    await updateUser(id, {
      status: CONFIRMED,
      date: Date.now(),
      data: null, // clean personal information after it's sent out?
    });

    res.status(200).send();
  } catch (e) {
    res.status(500).json({error: e.message});
  }
}
