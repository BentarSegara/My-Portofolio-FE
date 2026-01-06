import { Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './pages/Home';
import Projects from './pages/Projects';
import Detail from './pages/Detail';

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path='/' element={<Home />} />
      <Route path='/project/:userId' element={<Projects />} />
      <Route path='/project/detail/:id' element={<Detail />} />
    </Routes>
  )
}

export default App;