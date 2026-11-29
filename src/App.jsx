/*
Steps&journey of built wild-oasis-project

1- Planning application(requirments, pages, features, libraries needed)
2- Create vite@4 project and coby our starter files
3- Style our app using styled-component library.
4- Settup our pages and routes
5- Built AppLayout, Header, Sidebar. npm i react-icons (open docs).
6- Built our backend with Supabase, create cabins, guests, settings, bookings with relations tables
7- Let's manage our states with "React Query third party" library. All fetching and storing of remote data.
- react-query-devtools, react-hot-toasts, react-hook-form@7 
- Finishing crud operation on cabins and create out settings page with update functionality.

8- Advanced React Patterns, render props, component compound,  higher order component, reuasable modal.
- Create Modal, Table, Menu resuable compound component.

9- Optional more features: filtering and sorting (in client side and server side API), authentiaction & athuroization, dark mode .... / complete rest of application.
creating Booking table with booking details and checkin/out and delete function. 
Jonas not did the create/update functions ==> we will do it.!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

authentiaction & athuroization:
- Creating users on supabase form authencation option in sidebar. provider option which can descided any type of verification.
disabled confirm email option to be easy while development. then create you emails.

1- Create our login page with login function using react query then redirect to dashboard on success.
But here any one can access app pages so will move in to next part with adding the authorization.

2- authorization by creating protected route and get current user who is authenticated to checking


10- Create sign up form for creating new user. I will built table of user whick can manage them!!!!!!!!!!!!!!!!!!!.
- create signup functionality.
- Need confimration, enable onConfrim option from providers on supabase, then copy url of app to URL configration.
Get temp email from temp mail website then try the confirmation process.
- Will need to udpate this urls when go to production.

*/

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";

import GlobalStyle from "./styles/GlobalStyle.js";

import Dashboard from "./pages/Dashboard";
import Bookings from "./pages/Bookings";
import Booking from "./pages/Booking.jsx";
import Cabins from "./pages/Cabins";
import Users from "./pages/Users";
import Settings from "./pages/Settings";
import Account from "./pages/Account";
import Login from "./pages/Login";
import PageNotFound from "./pages/PageNotFound";
import Checkin from "./pages/Checkin.jsx";

import AppLayout from "./ui/AppLayout";
import ProtectedRoute from "./ui/ProtectedRoute";

import { DarkModeProvider } from "./context/DarkModeContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});

function App() {
  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools />
        <GlobalStyle />
        <BrowserRouter>
          <Routes>
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate replace to="dashboard" />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="booking/:bookingId" element={<Booking />} />
              <Route path="checkin/:bookingId" element={<Checkin />} />
              <Route path="cabins" element={<Cabins />} />
              <Route path="users" element={<Users />} />
              <Route path="settings" element={<Settings />} />
              <Route path="account" element={<Account />} />
            </Route>

            <Route path="login" element={<Login />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </BrowserRouter>

        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            success: {
              duration: 3000,
            },
            error: {
              duration: 10000,
            },
            style: {
              fontSize: "16px",
              maxWidth: "500px",
              padding: "16px 24px",
              backgroundColor: "var(--color-grey-0)",
              color: "var(--color-gery-700)",
            },
          }}
        />
      </QueryClientProvider>
    </DarkModeProvider>
  );
}

export default App;
