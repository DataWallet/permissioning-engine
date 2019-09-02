import {connect} from './database';

const getUsers = async () => {
    const client = await connect();
    const {results} = await client.query('select * from users');
    return results;
}

export default getUsers;