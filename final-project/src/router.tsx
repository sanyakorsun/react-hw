import { Navigate, createBrowserRouter } from "react-router"
import { RootLayout } from "./layouts/RootLayout"
import { BooksPage } from "./pages/BooksPage"
import { CardsPage } from "./pages/CardsPage"
import { ErrorPage } from "./pages/ErrorPage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { StatisticsPage } from "./pages/StatisticsPage"
import { VisitorsPage } from "./pages/VisitorsPage"

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, element: <Navigate to="/books" replace /> },
      { path: "books", Component: BooksPage },
      { path: "visitors", Component: VisitorsPage },
      { path: "cards", Component: CardsPage },
      { path: "statistics", Component: StatisticsPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
])
