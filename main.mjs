import 'dotenv/config';
import { NintexLib } from "./nintexLib.mjs";
import csv from 'csv-parser';
import fs from 'fs';

const nintex_env = process.env.NINTEX_ENV ? process.env.NINTEX_ENV : "TEST";

const createUsers = async (userList) => {
  const nintexLib = NintexLib(nintex_env);
  await nintexLib.getServiceToken();

  for (let i=0; i<userList.length; i++) {
    const user = userList[i];
    if (nintexLib.isUserInTenantByEmail(user.email) === true) {
      console.log("Skipping user already in tenant: ", user.email);
      continue;
    }

    console.log(`Creating user: ${user.email}, ${user.role}`)
    try {
      await nintexLib.createUser(user.email, user.role, user.firstName, user.lastName);
    } catch (error) {
      console.log(`Failed to create user: `, user);
      console.log(error);
    }
  }
}

const main = async (args) => {
  const userFileName = args[2];

  const users = [];

  fs.createReadStream(userFileName).pipe(csv()).on('data', (data) => users.push(data))
    .on('end', async () => {
      await createUsers(users);
    });
}

main(process.argv);
