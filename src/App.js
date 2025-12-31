import './App.css';
import Menu from './components/Menu';
import Home from './pages/home';
import Produtos from './pages/Produtos';
import Contato from './pages/Contato';
import { BrowserRouter, Routes, Route } from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>
     <Menu />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/produtos' element={<Produtos />} />
        <Route path='/contatos' element={<Contato />} />
      </Routes>
      </BrowserRouter>
  );
}

export default App;
