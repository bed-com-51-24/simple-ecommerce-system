const getConnection = require("./config/db");

async function test() {
    try {
        console.log("Trying to connect...");

        const connection = await getConnection();

        console.log("Connected successfully!");

        const result = await connection.execute(
            "SELECT USER FROM dual"
        );

        console.log("Query Result:");
        console.log(result.rows);

        await connection.close();

        console.log("Connection closed.");

    } catch (err) {
        console.error("ERROR:");
        console.error(err);
    }
}

test();