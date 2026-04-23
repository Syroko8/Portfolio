import { BrowserRouter as Router, Routes, Route } from 'react-router';
import './styles/App.css'
import Index from './pages/index'
import Console from './pages/Console'

function App () {
  return (
    <Router>
        <div className='App'>
            <Routes>
              <Route path='/portfolio' element={<Index/>} />
              <Route path='console' element={<Console/>} />
            </Routes>
        </div>
    </Router>
  );
}

export default App
