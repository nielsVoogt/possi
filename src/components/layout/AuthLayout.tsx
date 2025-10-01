import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const AuthLayout = () => {
  const { loading, userData, companyData, user } = useAuth();
  console.log(loading, userData, companyData, user);
  return (
    <div>
      <Outlet />
    </div>
  );
};

export { AuthLayout };
