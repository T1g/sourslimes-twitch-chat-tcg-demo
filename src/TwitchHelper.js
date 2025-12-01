import { useEffect } from 'react';

// export function listenForChannelPoints(){

//   const bearerPrefix = 'Bearer ';


//   window.Twitch.ext.onAuthorized(async (auth)=>{
//     if (!window.Twitch.ext.viewer.isLinked) return; 
//     const socket = new WebSocket("wss://eventsub.wss.twitch.tv/ws")

//     // Connection opened
//     socket.addEventListener("open", event => {
//       socket.send("Connection established")
//     });
    
//     // Listen for messages
//     socket.addEventListener("message", event => {
//       console.log("Message from server ", event.data)
//       const messageData = JSON.parse(event.data);
//       var sessionId = messageData.payload.session.id;
//       console.log(sessionId);
//     });

//     const queryURL = 'https://api.twitch.tv/helix/eventsub/subscriptions';

//     const queryResponse = await fetch(queryURL, {
//       type: 'channel.channel_points_custom_reward_redemption.add',
//       method: 'POST',
//       url: queryURL,
//       contentType: 'application/json',
//       headers: {
//           Authorization: bearerPrefix + auth.token,
//           clientId: auth.clientId,
//       },
//       body: {
//         sessionId: sessionId
//       }
//     });
//     const queryBody = await queryResponse.json();
//     console.log("GET Query Body:");
//     console.log(queryBody);

  
//   });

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