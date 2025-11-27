import { Outlet } from "react-router-dom";

export const MainLayout = () => {
  return (
    <>
      <header className="p-5 bg-green-400 text-center text-2xl">Users</header>
      <Outlet />
    </>
  );
};
