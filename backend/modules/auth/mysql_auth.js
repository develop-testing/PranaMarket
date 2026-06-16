const { get_connection } = require('../mysql_database/database.js')
const { new_member } = require('./auth.js')

const save_candidate = async (candidate) => {
    const connection = await get_connection()

    const result = await connection.execute("INSERT INTO `USERS` (email,password) VALUES (?, ?)", [
        candidate.email, candidate.password
    ])

    return result[0].insertId
}

const fetch_member = async (email) => {
    const connection = await get_connection()

    const result = await connection.execute("SELECT * FROM `USERS` WHERE email = ?", [email])
    const data = result[0][0]

    if (!data)
        return {ok: false, message: 'user not found'}

    return {
        ok: true,
        member: new_member(data.user_id, data.email, data.password)
    }
}

module.exports = { save_candidate, fetch_member }