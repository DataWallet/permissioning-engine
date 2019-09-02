import {connect} from './database';

const getUsers = async () => {
    const client = await connect();
    const query = client.query('SELECT * FROM users');
    const results = [];
    query.on('row', (row) => {
        results.push(row);
    });
    query.on('end', () => {
        return results;
    });
}

export default getUsers;