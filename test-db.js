async function test() {
  const connectionString = process.env.TEST_DATABASE_URL;

  if (!connectionString) {
    console.error("Missing TEST_DATABASE_URL.");
    process.exit(1);
  }

  const { Client } = await import("pg");
  const client = new Client({ connectionString });

  try {
    console.log("Connecting...");
    await client.connect();
    console.log("Connected successfully.");

    const result = await client.query("SELECT NOW()");
    console.log("Time:", result.rows[0]);
  } catch (error) {
    console.error("Connection error:", error);
    process.exitCode = 1;
  } finally {
    await client.end().catch(() => undefined);
  }
}

void test();
