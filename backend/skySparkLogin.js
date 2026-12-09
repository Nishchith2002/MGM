const { AuthClientContext } = require("./scramAuth");
require("dotenv").config();

function getSkySparkSysUrl() {
  const skyHost = process.env.SKY_HOST;

  if (!skyHost) {
    throw new Error("SKY_HOST is missing in the .env file.");
  }

  const host = skyHost.replace(/\/+$/, "");

 return /\/api$/i.test(host)
  ? `${host}/sys`
  : `${host}/api/sys`;
}

async function loginToSkySpark(username, password) {
  if (!username || !password) {
    throw new Error("Username and password are required.");
  }

  const client = new AuthClientContext(
    getSkySparkSysUrl(),
    username,
    password,
    true
  );

  return new Promise((resolve, reject) => {
    client.login(
      (headers) => {
        const authorization =
          headers.Authorization || headers.authorization;

        if (!authorization) {
          reject(new Error("SkySpark authorization token was not returned."));
          return;
        }

        resolve({ authorization });
      },
      (error) => {
        reject(new Error(`SkySpark authentication failed: ${error}`));
      }
    );
  });
}

module.exports = { loginToSkySpark };