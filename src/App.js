import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Link,
  Route,
} from "react-router-dom";
import BoosterPackOpener from './BoosterPackOpener';
import About from './About';
import CardListView from './CardListView';

export default function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Router>
          <header style={{ paddingBottom: '20px' }}>
            <Link to='/' className='pagelinks' onClick={() => { }}>
              <button>About</button>
            </Link>            
            <Link to='/boosterpack' className='pagelinks' onClick={() => { }}>
              <button>Open Booster Pack</button>
            </Link>
            <Link to='/collection' className='pagelinks' onClick={() => { }}>
              <button>View Obtained Cards</button>
            </Link>
          </header>
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/boosterpack" element={<BoosterPackOpener />} />
            <Route path="/collection" element={<CardListView />} />
          </Routes>
        </Router>
      </header>
    </div>
  );
}