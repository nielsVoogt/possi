import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

const AuthLayout = () => {
  const { loading, currentEmployee, companyData, user } = useAuth();
  console.log(loading, currentEmployee, companyData, user);
  return (
    <div>
      AUTHLAYOUT
      <Outlet />
    </div>
  );
};

export { AuthLayout };
