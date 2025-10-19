import { FC } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { ROUTES } from "../routes/paths";

export const requireAuth = (Component: FC) => {
  return (props: any) => {
    const isLoggedIn = useSelector((state: any) => state.auth.isLoggedIn);
    return isLoggedIn ? (
      <Component {...props} />
    ) : (
      <Navigate to={ROUTES.HOME} replace />
    );
  };
};
