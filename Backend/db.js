import mysql from 'mysql'

const database = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "port_troy"
})

export default database


