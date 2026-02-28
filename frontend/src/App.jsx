import React, { useEffect } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Home from './pages/home'
import Auth from './pages/auth'
import { getCurrentUser } from './services/api.js'
import { useSelector, useDispatch } from 'react-redux'

export const serverUrl = "http://localhost:3000"

const App = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    getCurrentUser(dispatch);
  }, [dispatch]);

  return (
    <Routes>
      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/auth" replace />}
      />
      <Route
        path="/auth"
        element={userData ? <Navigate to="/" replace /> : <Auth />}
      />
    </Routes>
  );
}

export default App;