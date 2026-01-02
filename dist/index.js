import { Client } from "pg";
const pgClient = new Client({
    connectionString: "postgresql://neondb_owner:npg_OFNLQr4H7qnb@ep-late-cell-ad81o9te-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
});
async function main() {
    await pgClient.connect();
    const response = await pgClient.query("SELECT * FROM users");
    console.log(response);
}
;
main();
//# sourceMappingURL=index.js.map