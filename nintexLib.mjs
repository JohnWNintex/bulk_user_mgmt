


export const NintexLib = (env = "TEST", region = "us") => {
  let token = undefined;
  const domain = {
    "PROD": "nintex.io",
    "TEST": "nintextest.io",
  };
  const authEndpoint = `https://${region}.${domain[env]}/authentication/v1/token`;
  const usersEndpoint = `https://${region}.${domain[env]}/tenants/v1/users`;

  const getServiceToken = async () => {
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

    if (tokenResponse.status != 200) {
      throw Error(`Failed to get service token: ${tokenResponse.status}, statusText: ${tokenResposne.statusText}`);
    }

    token = await tokenResponse.json();

    return token;
  }

  const isUserInTenantByEmail = async (email) => {
    const users = await getUsersInTenant();

    if (users) {
      for (let i=0; i<users.length; i++) {
        if (users[i].email.toLowerCase() === email.toLowerCase()) {
          return true;
        }
      }
    }

    return false;
  }


  const getUsersInTenant = async () => {
    const getUsersResponse = await fetch(usersEndpoint, 
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token.access_token}`,
          "Content-Type": "application/json"
        },
      }
    );

    return (await getUsersResponse.json()).users;
  }

  const deleteUser = async (userId) => {
    const deleteUserResponse = await fetch(usersEndpoint + `/${userId}`, 
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token.access_token}`,
          Accept: 'application/problem+json'
        },
      }
    );

    if (deleteUserResponse.status !== 204) {
      throw Error(`Failed with status: ${deleteUserResponse.status}, statusText: ${deleteUserResponse.statusText}`)
    }

    return deleteUserResponse;
  }

  const createUser = async (email, role, firstName, lastName) => {
    const body = {
      email,
      firstName,
      lastName,
      role 
    };

    const createUserResponse = await fetch(usersEndpoint, 
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token.access_token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );

    if (createUserResponse.status !== 201) {
      throw Error(`Failed with status: ${createUserResponse.status}, statusText: ${createUserResponse.statusText}`)
    }

    return createUserResponse.json();
  }

  const cleanUpUserByName = async (name) => {
    const users = await getUsersInTenant();

    for (let i=0; i<users.length; i++) {
      if (users[i].email.includes(name)) {
        console.log(`deleting user: ${users[i].email}, id: ${users[i].id}`);
        await deleteUser(users[i].id)
      }
    }
  }

  return {
    getServiceToken,
    createUser,
    getUsersInTenant,
    deleteUser,
    cleanUpUserByName,
    isUserInTenantByEmail
  }
}