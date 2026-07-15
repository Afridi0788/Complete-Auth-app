import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import './index.css'
import App from './App.tsx'
import Services from './Pages/Services.tsx';
import SignUp from './Pages/SignUp.tsx';
import Login from './Pages/Login.tsx';
import About from './Pages/About.tsx';
import RootLayout from './Pages/RootLayout.tsx';
import UserLayout from './Pages/users/UserLayout.tsx';
import UserHome from './Pages/users/UserHome.tsx';
import UserProfile from './Pages/users/UserProfile.tsx';
import OAuthSuccess from './Pages/OAuthSuccess.tsx';
import OAuthFailure from './Pages/users/OAuthFailure.tsx';

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<App />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="services" element={<Services />} />
        <Route path="about" element={<About />} />

        {/* Nests UserHome and UserProfile INSIDE UserLayout */}
        <Route path="dashboard" element={<UserLayout />}>
          <Route index element={<UserHome />} />
          <Route path="profile" element={<UserProfile />} />
        </Route>
      </Route>
      <Route path="oauth/success" element={<OAuthSuccess />} />
      <Route path="oauth/failure" element={<OAuthFailure />} />
    </Routes>
  </BrowserRouter>,
);