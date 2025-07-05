import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Link,
  Route,
} from "react-router-dom";
import BoosterPackOpener from './video_component/BoosterPackOpener';
import MobileBoosterPackOpener from './mobile/BoosterPackOpener';
import About from './About';
import CardListView from './video_component/CardListView';
import MobileCardListView from './mobile/CardListView';
import aboutButton from './assets/help_button.png'
import boosterPackButton from './assets/booster_pack_button.png'
import collectionButton from './assets/collection_button.png'

export default function App(props) {
  
  window.Twitch.ext.onAuthorized(async (auth) => {
    if (!window.Twitch.ext.viewer.isLinked){
      window.Twitch.ext.actions.requestIdShare();
    }
  });

  const isWeb = props.isWeb;

  return (
    <div className="App">
        <Router>
      <header className="App-header" /*style={isWeb ? {backgroundColor: '#282c34'}:{backgroundColor:'#444444'}}*/>
            <Link to='/' className='pagelinks' onClick={() => { }}>
              <img width={75} src={aboutButton} alt='ABOUT'></img>
            </Link>            
            <Link to='/boosterpack' className='pagelinks' onClick={() => { }}>
              <img width={75} src={boosterPackButton} alt='BOOSTER PACK'></img>
            </Link>
            <Link to='/collection' className='pagelinks' onClick={() => { }}>
              <img width={75} src={collectionButton} alt='COLLECTION'></img>
            </Link>
          </header>
          <body className='App-body'>
          <Routes>
            <Route path="/" element={<About/>} />
            <Route path="/boosterpack" element={isWeb ? <BoosterPackOpener/> : <MobileBoosterPackOpener/>} />
            <Route path="/collection" element={isWeb ? <CardListView/> : <MobileCardListView/>} />
          </Routes>
          </body>
        </Router>
    </div>
  );
}