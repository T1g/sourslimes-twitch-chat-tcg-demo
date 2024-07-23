import { useEffect } from 'react';

const bearerPrefix = 'Bearer ';
const queryURL = 'https://pma02bw842.execute-api.us-east-2.amazonaws.com/TTCT-API/Query';

export function getUserCardList(){
  window.Twitch.ext.onAuthorized(async (auth) => {
    if (!window.Twitch.ext.viewer.isLinked) return;
    console.log(auth);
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

    })
}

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