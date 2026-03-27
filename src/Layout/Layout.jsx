import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">

     
      <nav className="bg-black text-white p-4 flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/info">Userlist</Link>
      </nav>

      <main className="flex-1 p-4">
        <Outlet />
      </main>

      
      <footer className="bg-black text-white p-4 text-center">
        Footer
      </footer>

    </div>
  );
}