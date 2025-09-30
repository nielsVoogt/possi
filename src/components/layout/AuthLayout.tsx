import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const AuthLayout = () => {
  const { loading, userData, companyData, user } = useAuth();
  return (
    <div>
      {JSON.stringify(loading)}
      {JSON.stringify(userData)}
      {JSON.stringify(companyData)}
      {JSON.stringify(user)}
      <Outlet />
    </div>
  );
};

export { AuthLayout };
