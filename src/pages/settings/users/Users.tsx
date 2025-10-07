import { ROLES } from "../../../types/roles";
import { createInvite } from "../../../services/company";
import { useAuth } from "../../../context/useAuth";

const Users = () => {
  const { companyData } = useAuth();

  const handleOnClick = async () => {
    if (!companyData?.id) return;

    const code = await createInvite({
      companyId: companyData?.id,
      role: ROLES.SERVICE,
    });

    alert(`Invite code created: ${code}`);
  };

  return (
    <div>
      <button onClick={handleOnClick}>sdd</button>
    </div>
  );
};

export default Users;
