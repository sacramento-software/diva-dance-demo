import { Route, Routes } from 'react-router-dom';
import { Toast } from './components/ui';
import { Home } from './pages/Home/Home';
import { Login } from './pages/Login';

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Toast />
    </>
  );
}
