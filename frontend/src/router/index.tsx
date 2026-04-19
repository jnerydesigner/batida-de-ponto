import { createBrowserRouter } from 'react-router'

import { AppLayout } from '../components/layout/app-layout'
import { DayDetailsPage } from '../pages/day-details-page'
import { HolidaysPage } from '../pages/holidays-page'
import { HomePage } from '../pages/home-page'

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'dia/:date',
        element: <DayDetailsPage />,
      },
      {
        path: 'feriados',
        element: <HolidaysPage />,
      },
    ],
  },
])
