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

export default function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Router>
          <header style={{ paddingBottom: '20px' }}>
            <Link to='/' className='pagelinks' onClick={() => { }}>
              <button>Home</button>
            </Link>            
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