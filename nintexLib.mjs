


export const NintexLib = () => {
  let token = undefined;
  const authEndpoint = "https://us.nintextest.io/authentication/v1/token";

  getServiceToken = async () => {
    const client_id = process.env.CLIENT_ID;
    const client_secret = process.env.CLIENT_SECRET;
    const body = {
      client_id,
      client_secret,
      grant_type: "client_credentials"
    };

    const tokenResponse = await fetch(authEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    return await tokenResponse.json();
  }

  return {
    getServiceToken
  }
}