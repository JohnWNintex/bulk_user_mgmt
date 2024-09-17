import 'dotenv/config';
import { NintexLib } from '../nintexLib.mjs';


describe('auth', () => {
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
});