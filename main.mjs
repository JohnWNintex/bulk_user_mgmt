import 'dotenv/config';
import { NintexLib } from "./nintexLib.mjs";
import csv from 'csv-parser';
import fs from 'fs';

const nintex_env = process.env.NINTEX_ENV ? process.env.NINTEX_ENV : "TEST";
const nintex_region = process.env.REGION ? process.env.REGION : "us";
const client_id = process.env


const createUsers = async (userList) => {
  const nintexLib = NintexLib(nintex_env, nintex_region);
  await nintexLib.getServiceToken();

  const errors = [];

  for (let i=0; i<userList.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 3000));
    const user = userList[i];

    console.log(`Creating user: ${user.email}, ${user.role}`);
    const isUserInTenant = await nintexLib.isUserInTenantByEmail(user.email);
    if (isUserInTenant === true) {
      console.log("Skipping user already in tenant: ", user.email);
      continue;
    }

    try {
      await nintexLib.createUser(user.email, user.role, user.firstName, user.lastName);
    } catch (error) {
      errors.push(user);
      console.log(`Failed to create user: `, user);
      console.log(error.message);
    }

  }

  console.log("Errors: \n");
  errors.forEach((error) => {
    const { email, firstName, lastName, role } = error;
    console.log(`${email},${firstName},${lastName},${role}`)
  });
}

const main = async (args) => {
  const userFileName = args[2];

  const users = [];

  fs.createReadStream(userFileName).pipe(csv()).on('data', (data) => { users.push(data)})
    .on('end', async () => {
      await createUsers(users);
    });
}

main(process.argv);
