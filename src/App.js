import logo from './logo.svg';
import './App.css';
import './tailwind.css';

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Outlet } from "react-router";


import Home from './components/pages/Home.jsx';
import Projects from './components/pages/Projects.jsx';
import Contact from './components/pages/Contact.jsx';

import Header from './components/layout/Header.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <Home />,
    children: [
        { index: true, Component: Home },
        { path: "home", Component: Home },
        { path: "projets", Component: Projects },
        {path: "contact", Component: Contact}
    ]
  }
]);


function Layout() {
  return (
    <div className="App tracking-wide">
      <Header />
      <Outlet />
    </div>
  );
}

function App() {
  return (
      <RouterProvider router={router} />
  );
}

export default App;
