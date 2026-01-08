
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Login from './features/auth/page/LoginPage';
import Register from './features/auth/page/RegisterPage';
import Dashboard from './features/dashboard/page/DashboardPage';
import MainPage from './components/layout/MainPage';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainPage />}>
          <Route path='/' element={<Dashboard />} /> 
        </Route>
          <Route path='/' element={<Dashboard />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='*' element={<h1>Page Not Found ! 🔍</h1>} /> 
      </Routes>
    </BrowserRouter>
  )
}

export default App
