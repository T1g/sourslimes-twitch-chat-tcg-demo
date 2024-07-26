import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Link,
  Route,
} from "react-router-dom";
import BoosterPack from './BoosterPack';
import Home from './Home';
import CardListView from './CardListView';
import { useEffect, useState } from 'react';

export default function App() {
  const bearerPrefix = 'Bearer ';
  const [sessionId, setSessionId] = useState();
  const authURL = 'https://id.twitch.tv/oauth2/authorize';
  const oAuthTokenURL = 'https://id.twitch.tv/oauth2/token';
  const apiSubURL = 'https://api.twitch.tv/helix/eventsub/subscriptions';

  const oAuthURLEXTENDED = "https://id.twitch.tv/oauth2/authorize?response_type=token&client_id=a7or2jy418ofij0gvbpq4vpmw1x3ec&redirect_uri=http://localhost:3000&scope=channel%3read%3redemptions";

  function listenForChannelPoints() {

    window.Twitch.ext.onAuthorized(async (auth) => {
      if (!window.Twitch.ext.viewer.isLinked) return;      

      const socket = new WebSocket("wss://eventsub.wss.twitch.tv/ws?keepalive_timeout_seconds=600");


      socket.addEventListener("open", async event => {
        console.log("Websocket Opened");
      });

      // Listen for messages
      socket.addEventListener("message", async (event) => {
        console.log("Message from server ", event.data)
        const messageData = JSON.parse(event.data);

        if (messageData.metadata.message_type === 'session_welcome') {
          console.log("WELCOME");
          setSessionId(messageData.payload.session.id);
          console.log(messageData.payload.session.id);

          const authOptions = {
            method: 'POST',
            headers: {
              "Content-Type": "application/json",
              Authorization: bearerPrefix + '7ybsgwdtkhozh0uway6q82a2c10q76',
              "Client-Id": auth.clientId,
            },
            body: JSON.stringify({
            type: "channel.channel_points_custom_reward_redemption.add",
            version: "1",
            condition: {
              broadcaster_user_id: auth.channelId
            },
            transport: {
              method: "websocket",
              session_id: messageData.payload.session.id
            },
          })
          };

          const apiSubResponse = await fetch(apiSubURL, authOptions);
          const apiSubBody = await apiSubResponse.json();
          console.log("GET apiSub Body:");
          console.log(apiSubBody);

        }

      
      });

      socket.addEventListener("close", event => {
        console.log("WEBSOCKET CLOSED");
        console.log(event);
      });
      socket.addEventListener("error", event => {
        console.log("WEBSOCKET ERROR");
        console.log(event);
      });

    });

  }

  useEffect(() => {
    console.log("setting up eventsub");
    listenForChannelPoints();
  }, []);
  return (
    <div className="App">
      <header className="App-header">
        <Router>
          <header style={{ paddingBottom: '20px' }}>
            <Link to='/boosterpack' className='pagelinks' onClick={() => { }}>
              <button>Open Booster Pack</button>
            </Link>
            <Link to='/collection' className='pagelinks' onClick={() => { }}>
              <button>View Obtained Cards</button>
            </Link>
          </header>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/boosterpack" element={<BoosterPack />} />
            <Route path="/collection" element={<CardListView />} />
          </Routes>
        </Router>
      </header>
    </div>
  );
}