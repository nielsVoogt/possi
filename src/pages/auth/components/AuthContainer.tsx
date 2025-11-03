const AuthContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="p-6 border border-white/10 bg-[#111315] rounded-md max-w-xs w-full mx-auto mt-20">
      {children}
    </div>
  );
};

export default AuthContainer;
