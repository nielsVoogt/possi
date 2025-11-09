import { useAuth } from "../../context/useAuth";

const Dashboard = () => {
  const { companyData } = useAuth();

  return (
    <div className="page-container">
      <h2>Dashboard {companyData?.companyName}</h2>
      <p>Welcome to the POS system!</p>
    </div>
  );
};

export default Dashboard;
