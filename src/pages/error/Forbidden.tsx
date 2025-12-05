import ErrorPage from "./ErrorPage";

const Forbidden = () => (
  <ErrorPage
    title="403 - Forbidden"
    message="You do not have permission to access this page."
  />
);

export default Forbidden;
