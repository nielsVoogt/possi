import { signUpWithInvite } from "../../services/company";
import { useParams } from "react-router-dom";

const Join = () => {
  const { inviteCode } = useParams();

  if (!inviteCode) {
    return <div>Go back, code not found</div>;
  }

  const handleSignUp = async () => {
    try {
      const result = await signUpWithInvite(
        "jane@example.com",
        "superSecurePassword!",
        inviteCode
      );
      console.log("Signed up:", result);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <button onClick={handleSignUp}>SignUp</button>
    </div>
  );
};

export default Join;
