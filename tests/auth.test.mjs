import { config } from 'dotenv';
import { NintexLib } from '../nintexLib.mjs';

config({ path: './.test_env'});

describe('auth', () => {

  beforeAll(async () => {
    const nintexLib = NintexLib();
    await nintexLib.getServiceToken();
    await nintexLib.cleanUpUserByName('test_');
  });
  
  afterAll(async () => {
    const nintexLib = NintexLib();
    await nintexLib.getServiceToken();
    await nintexLib.cleanUpUserByName('test_');
  });

  it('Checks if a user exists before trying to add it', async () => {
    const nintexLib = NintexLib();
    const serviceToken = await nintexLib.getServiceToken();
    const testUser = await nintexLib.createUser('test_checkUserExists@nintex.com', 'developer', 'test', 'user');

    const isUserInTenant = await nintexLib.isUserInTenantByEmail('test_checkUserExists@nintex.com');
    expect(isUserInTenant).toBe(true);
  });
  
  it('Checks if a user does not exist', async () => {
    const nintexLib = NintexLib();
    const serviceToken = await nintexLib.getServiceToken();

    const isUserInTenant = await nintexLib.isUserInTenantByEmail('test_thisuserneverexists@nintex.com');
    expect(isUserInTenant).toBe(false);
  });

  it('Gets the client secret and client ID', () => {
    expect(process.env.CLIENT_ID).not.toBe(undefined);
    expect(process.env.CLIENT_SECRET).not.toBe(undefined);
  });

  it('Gets a service app token', async () => {
    const nintexLib = NintexLib();

    const serviceToken = await nintexLib.getServiceToken();

    expect(serviceToken).not.toBe(undefined);
    expect(serviceToken.access_token).not.toBe(undefined);
  });

  it('Gets users in tenant', async () => {
    const nintexLib = NintexLib();
    const serviceToken = await nintexLib.getServiceToken();

    const users = await nintexLib.getUsersInTenant();
    expect(users.length).not.toBe(0);
    expect(users[0].id).not.toBe(undefined);
  });

  it('Deletes a user', async () => {
    const nintexLib = NintexLib();
    await nintexLib.getServiceToken();
    const createTestUser = await nintexLib.createUser("test_deleteuser@nintex.com", "designer", "firstName", "lastName");
    const deletedUser = await nintexLib.deleteUser(createTestUser.id);
    expect(deletedUser).not.toBe(undefined);
  }); 

  it('Creates a user', async () => {
    const nintexLib = NintexLib();
    const serviceToken = await nintexLib.getServiceToken();

    const user = await nintexLib.createUser("test_createuser@nintex.com", "designer", "firstName", "lastName");
    expect(user).not.toBe(undefined);
  });

  it.only("Retrieves list of users in a tenant", async () => {
    const nintexLib = NintexLib();
    const serviceToken = await nintexLib.getServiceToken();

    const user = await nintexLib.getUsersInTenant();
    expect(users.length).not.toBe(0);

    const userIds = 

  });
});


