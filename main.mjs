import 'dotenv/config';
import { NintexLib } from "./nintexLib.mjs";
import csv from 'csv-parser';
import fs from 'fs';

const createUsers = async (userList) => {
  const nintexLib = NintexLib("TEST");
  await nintexLib.getServiceToken();

  for (let i=0; i<userList.length; i++) {
    const user = userList[i];
    console.log(`Creating user: ${user.email}, ${user.role}`)
    nintexLib.createUser(user.email, user.role, user.firstName, user.lastName);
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
