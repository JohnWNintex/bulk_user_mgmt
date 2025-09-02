# To install:
yarn install

# To Run:
Requires a .env file with the following variables:
CLIENT_ID: The client ID for your service app
CLIENT_SECRET: The client secret for your service app
NINTEX_ENV: Optional Nintex environment. One of "TEST" or "PROD". Defaults to "TEST";

node --experimental-vm-modules ./main.mjs userList.csv 

# CSV File Format:

email,firstName,lastName,username,role,NLX_role
test1@nintex.com,test1firstName,test1lastName,test1@nintex.com,designer,designer
test2@nintex.com,test2firstName,test2lastName,test2@nintex.com,designer,designer
test3@nintex.com,test3firstName,test3lastName,test3@nintex.com,designer,designer
test4@nintex.com,test4firstName,test4lastName,test4@nintex.com,designer,designer


Permitted Roles:
designer,
developer,
automationAdmin,
globalAdmin,
participant
