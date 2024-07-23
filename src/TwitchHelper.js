import { useEffect } from 'react';

const bearerPrefix = 'Bearer ';
const queryURL = 'https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query';

export function getUserCardList(){
  window.Twitch.ext.onAuthorized(async (auth) => {
    if (!window.Twitch.ext.viewer.isLinked) return;
    console.log(auth);
    // const endpointUrl = "https://api.twitch.tv/helix/users";
    // const url = `${endpointUrl}?id=${window.Twitch.ext.viewer.id}`;
    // const response = await fetch(url, {
    //   headers: {
    //     "client-id": auth.clientId,
    //     Authorization: `Extension ${auth.helixToken}`,
    //   },
    // });
    // const body = await response.json();
    // console.log("Username:", body.data.at(0)?.display_name);
    // console.log("User ID:", body.data.at(0)?.id);

    const queryResponse = await fetch(queryURL, {
        type: 'GET',
        url: queryURL,
        contentType: 'application/json', 
        headers: {
          Authorization: bearerPrefix + auth.token,
        }
      });
    const queryBody = await queryResponse.json();
    console.log("Query Body:");
    console.log(queryBody);

    // console.log(getSecret());

    //const payload = verifyAndDecode(req.headers.authorization);
    
    //if (payload.err) return response(401, JSON.stringify(payload));
    // $.ajax()
    // get("https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query", {
      
    //   // type: 'GET',
    //   // contentType: 'application/json',
    //   headers: {
    //      Authorization: bearerPrefix + auth.token,
    //   }
      
    // var xmlHttp = new XMLHttpRequest();
    // xmlHttp.open( "GET", queryURL, false);
    // xmlHttp.setRequestHeader('headers', {'Authorization': 'Bearer ' + auth.token});
    // xmlHttp.send( null );
    // console.log(xmlHttp.responseText);
    

    // myData.save(function (err) {
    //   if (err) return handleError(err);
    //   // Saved!
    // });

    })
}

// function verifyAndDecode(header) {
//   const secret = getSecret();
//   if (header.startsWith(bearerPrefix)) {
//     try {
//       const token = header.substring(bearerPrefix.length);
//       return jsonwebtoken.verify(token, secret, { algorithms: ['HS256'] });
//     }
//     catch (e) {
//       return console.log('Invalid JWT');
//     }
//   }
// }

// function getSecret(){
//   const key = "iUbow4PfuWP/K+XVLVY21B4LpaD63Nnt3nLY7OJGdyM=";
//   const secret = atob(key);
//   return secret;
//   // return key;
// }

// export function getUserNameAndID() {
//   let name = "";
//   let id = "";
//   window.Twitch.ext.onAuthorized(async (auth) => {
//     if (!window.Twitch.ext.viewer.isLinked) return;
//     console.log(auth);
//     const endpointUrl = "https://api.twitch.tv/helix/users";
//     const url = `${endpointUrl}?id=${window.Twitch.ext.viewer.id}`;
//     const response = await fetch(url, {
//       headers: {
//         "client-id": auth.clientId,
//         Authorization: `Extension ${auth.helixToken}`,
//       },
//     });
//     const body = await response.json();
//     console.log("Username:", body.data.at(0)?.display_name);
//     console.log("User ID:", body.data.at(0)?.id);
//     name = body.data.at(0)?.display_name;
//     id = body.data.at(0)?.id;
//     // console.log("body", body);
//   })
//   return { user_name: name, user_id: id};
// }
// export function getChannelNameAndID() {
//   let name = "";
//   let id = "";
//   window.Twitch.ext.onAuthorized(async (auth) => {
//     if (!window.Twitch.ext.viewer.isLinked) return;
//     const channel_url = `https://api.twitch.tv/helix/channels?broadcaster_id=${auth.channelId}`;
//     const channel_response = await fetch(channel_url, {
//       headers: {
//         "client-id": auth.clientId,
//         Authorization: `Extension ${auth.helixToken}`,
//       },
//     });
//     const channel_body = await channel_response.json();
//     console.log("Streamer Username:", channel_body.data.at(0)?.broadcaster_name);
//     console.log("Streamer ID:", channel_body.data.at(0)?.broadcaster_id);
//     // console.log("body", channel_body);
//     name = channel_body.data.at(0)?.broadcaster_name;
//     id = channel_body.data.at(0)?.broadcaster_id;
//   })
//   return { channel_name: name, channel_id: id};
// }
export function useTwitchScript() {
  useEffect(() => {
    const script = document.createElement('script');

    script.src = 'https://extension-files.twitch.tv/helper/v1/twitch-ext.min.js';
    script.async = true;

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    }
  }, []);
}