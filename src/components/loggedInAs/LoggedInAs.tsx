import { useAuth } from "../../context/useAuth";

const LoggedInAs = () => {
  const { currentEmployee } = useAuth();

  return (
    currentEmployee && (
      <div className="text-sm">
        <div className="font-semibold">Logged in as:</div>
        <div className="text-white/70">{currentEmployee.name} </div>
      </div>
    )
  );
};

export default LoggedInAs;
