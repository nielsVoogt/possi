const AuthContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="w-full max-w-xs p-6 mx-auto mt-20 border rounded-md border-white/10 bg-background">
      {children}
    </div>
  );
};

export default AuthContainer;
