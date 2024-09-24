# To install:
yarn install

# To Run:
Requires a .env file with the following variables:
CLIENT_ID: The client ID for your service app
CLIENT_SECRET: The client secret for your service app
NINTEX_ENV: Optional Nintex environment. One of "TEST" or "PROD". Defaults to "TEST";

node --experimental-vm-modules ./main.mjs userList.csv 

# CSV File Format:
See userList.csv for example of csv file format.

Permitted Roles:
designer,
developer,
automationAdmin,
globalAdmin,
participant