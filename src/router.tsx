import { Suspense, lazy, type ReactNode } from "react";
import { createBrowserRouter } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { AppErrorPage } from "@/pages/app-error-page";

const HomePage = lazy(() =>
  import("@/pages/home-page").then((module) => ({ default: module.HomePage })),
);
const CreateManualPage = lazy(() =>
  import("@/pages/create-manual-page").then((module) => ({
    default: module.CreateManualPage,
  })),
);
const CreateSmartPage = lazy(() =>
  import("@/pages/create-smart-page").then((module) => ({
    default: module.CreateSmartPage,
  })),
);
const ListDetailPage = lazy(() =>
  import("@/pages/list-detail-page").then((module) => ({
    default: module.ListDetailPage,
  })),
);

function withSuspense(node: ReactNode) {
  return (
    <Suspense
      fallback={
        <Card className="h-64 animate-pulse border-white/80 bg-white/60" />
      }
    >
      {node}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppShell />,
    errorElement: <AppErrorPage />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: "lists/new", element: withSuspense(<CreateManualPage />) },
      { path: "lists/smart", element: withSuspense(<CreateSmartPage />) },
      { path: "lists/:listId", element: withSuspense(<ListDetailPage />) },
    ],
  },
]);
