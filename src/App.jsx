import { Route , Routes } from 'react-router-dom';
import Home from './pages/Home';
import News from './pages/news';
import About from './pages/about'
import Service from './pages/services'
import NotFound from './pages/404'
import Usage from './pages/services/usage/index'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/news' element={<News />} />
      <Route path='/about' element={<About/>}/>
      <Route path='/service' element={<Service/>}/>
      <Route path='/service/usage' element={<Usage/>}/>
      <Route path="/news/*" element={<News />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default App
