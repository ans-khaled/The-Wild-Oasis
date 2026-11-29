import { useNavigate } from "react-router-dom";
import useUser from "../features/authentication/useUser";
import Spinner from "./Spinner";
import { useEffect } from "react";
import styled from "styled-components";

const FullPage = styled.div`
  height: 100vh;
  background-color: var(--color-grey-50);
  display: flex;
  justify-content: center;
  align-items: center;
`;

function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  // 1- Load current user when log in.
  const { isLoading, user, isAuthenticated } = useUser();

  // 3- If there is no authenticated user, redirect to the /login.
  useEffect(
    function () {
      if (!isAuthenticated && !isLoading) navigate("/login");
    },
    [isAuthenticated, isLoading, navigate],
  );

  // 2- While loading, display spinner.
  if (isLoading)
    return (
      <FullPage>
        <Spinner />;
      </FullPage>
    );

  console.log(user);

  // 4- If user is authenticated go to app.
  if (isAuthenticated) return children;
}

export default ProtectedRoute;
