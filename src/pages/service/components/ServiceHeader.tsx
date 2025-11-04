import LoggedInAs from "../../../components/loggedInAs/LoggedInAs";

const ServiceHeader = () => {
  return (
    <div className="flex flex-row items-center h-20 p-6 bg-black border-b border-white/20">
      <div className="flex divide-x divide-white/40">
        <div className="pr-4">
          <h1 className="flex text-5xl font-bold text-white">POSSI</h1>
        </div>
        <div className="flex items-center pl-4">
          <LoggedInAs />
        </div>
      </div>
    </div>
  );
};

export default ServiceHeader;
