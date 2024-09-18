import 'dotenv/config';
import { NintexLib } from '../nintexLib.mjs';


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
});


