import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { FormBuilderPage } from "./pages/FormBuilderPage";
import { FormFillerPage } from "./pages/FormFillerPage";
import { FormResponsesPage } from "./pages/FormResponsesPage";
import { HomePage } from "./pages/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "forms/new", element: <FormBuilderPage /> },
      { path: "forms/:id/edit", element: <FormBuilderPage /> },
      { path: "forms/:id/fill", element: <FormFillerPage /> },
      { path: "forms/:id/responses", element: <FormResponsesPage /> },
    ],
  },
]);
