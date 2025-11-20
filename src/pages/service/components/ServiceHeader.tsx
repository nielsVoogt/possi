import LoggedInAs from "../../../components/loggedInAs/LoggedInAs";
import Logo from "../../../components/logo/Logo";
import { Power } from "lucide-react";
import { UnstyledButton } from "@mantine/core";
import { auth } from "../../../firebase";
import { modals } from "@mantine/modals";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const ServiceHeader = () => {
  const navigate = useNavigate();

  const handleOnLogoutClick = () => {
    modals.openConfirmModal({
      title: <div className="text-lg font-semibold">Log out</div>,
      children: (
        <div className="text-sm">Are you sure you want to log out?</div>
      ),
      labels: { confirm: "Log out", cancel: "Cancel" },
      confirmProps: { variant: "primary" },
      onConfirm: async () => {
        await signOut(auth);
        navigate("/login");
      },
    });
  };

  return (
    <div className="flex flex-row items-center justify-between h-20 p-6 bg-black border-b border-white/20">
      <div className="flex items-center divide-x divide-white/40">
        <Logo className="w-auto h-8 pr-4 " />
        <div className="flex items-center pl-4">
          <LoggedInAs />
        </div>
      </div>
      <div>
        <UnstyledButton
          onClick={handleOnLogoutClick}
          className="flex items-center w-full gap-3 px-4 py-3 -ml-3 -mr-3 text-gray-400 transition-colors duration-200 rounded-md hover:text-white"
        >
          <Power size={17} className="relative shrink-0" />
          <span className="text-sm">Logout</span>
        </UnstyledButton>
      </div>
    </div>
  );
};

export default ServiceHeader;
