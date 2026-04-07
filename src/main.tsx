import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import "@fontsource/space-grotesk/latin.css";
import ErrorPage from "./ErrorPage.tsx";
import Root from "./Root.tsx";
import Home from "./Home.tsx";
import { fonts, colors, components } from "./theme/theme.ts";
import Logs from "./Logs/Logs.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Filters from "./Filters/Filters.tsx";
import LogDetails from "./Logs/LogDetails.tsx";

const theme = extendTheme({ fonts, colors, components });

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/mobile",
        element: <Logs mobile={true} />,
      },
      {
        path: "/mobile/:id",
        element: <LogDetails mobile={true} />,
      },
      {
        path: "/logs",
        element: <Logs mobile={false} />,
      },
      {
        path: "/logs/:id",
        element: <LogDetails mobile={false} />,
      },
      {
        path: "/filters",
        element: <Filters exclude={false} />,
      },
      {
        path: "/exclude",
        element: <Filters exclude={true} />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ChakraProvider
      toastOptions={{ defaultOptions: { position: "top", isClosable: true, duration: 4000 } }}
      theme={theme}
    >
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ChakraProvider>
  </React.StrictMode>
);
