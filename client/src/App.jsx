import React, { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'
import InterviewPage from './pages/InterviewPage.jsx'
import InterviewHistory from './pages/InterviewHistory.jsx'
import Pricing from './pages/Pricing.jsx'
import InterviewReport from './pages/InterviewReport.jsx'

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const ServerUrl = "https://prepforge-xg5y.onrender.com"

const App = () => {
  const dispatch = useDispatch()
  useEffect(() => {
    const getUser = async () => {
        try {
            const result = await axios.get(
                ServerUrl + "/api/user/current-user",
                {
                    withCredentials: true,
                }
            );

           dispatch(setUserData(result.data))
        } catch (error) {
           console.log(error)
           dispatch(setUserData(null))
        }
    };

    getUser();
}, [dispatch]);
return (
  <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/interview" element={<InterviewPage />} />
      <Route path="/history" element={<InterviewHistory />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/report/:id" element={<InterviewReport />} />
    </Routes>

    <ToastContainer
      position="top-right"
      autoClose={3000}
      theme="colored"
    />
  </>
)
}

export default App
