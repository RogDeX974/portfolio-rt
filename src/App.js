import logo from './logo.svg';
import './App.css';

import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

import Home from './components/pages/Home.jsx';
import ErrorPage from './components/pages/ErrorPage.jsx';

import Sidebar from './components/layout/Sidebar.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
        { index: true, Component: Home },
        { path: "home", Component: Home },
    ]
  }
]);


function Layout() {
  return (
    <div className="App tracking-wide">
      <Sidebar />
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
