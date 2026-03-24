import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout/Layout.jsx";
import Home from "./pages/Home";

import CareerDetails from "./pages/CareerDetails.jsx";
import Careers from "./pages/Careers.jsx";
import NotFound from "./pages/NotFound";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "services",
        element: <Services />,
      },
       {
        path: "careers",
        element: <Careers />,
      },
        {
        path: "career-details",
        element: <CareerDetails />,
      },
       {
        path: "contact",
        element: <Contact />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;