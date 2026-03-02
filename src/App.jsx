import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./views/Layout";
import Home from "./views/Home";
import MyPlants from "./views/MyPlants";
import CreatePlant from "./views/CreatePlant";
import UpdatePlant from "./views/UpdatePlant";
import About from "./views/About";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/myplants",
          element: <MyPlants />,
        },
        {
          path: "/myplants/create",
          element: <CreatePlant />,
        },
        {
          path: "/myplants/update/:id",
          element: <UpdatePlant />,
        },
        {
          path: "/about",
          element: <About />,
        },
      ],
    },
  ],
  {
    basename: "/FlowerPlant",
  }
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
