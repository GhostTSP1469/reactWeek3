import { Link, Outlet } from "react-router-dom";
import calogo from "../assets/calogo.png"
import mlogo from "../assets/mlogo.png"
import contact from "../assets/contact.png"
import loc from "../assets/loc.png"
import fb from "../assets/fb.png"
import twit from "../assets/twit.png"
import In from "../assets/in.png"

const Layout = () => {
  return (
    <div>
     <nav className="bg-black text-white px-12 py-4 flex items-center justify-between">

 
  <div className="flex items-center gap-3">
    <img src={calogo} className="w-10 h-10" />
    <div className="leading-tight">
      <p className="font-semibold">Catalyst</p>
      <p className="text-sm text-gray-400">Analytics</p>
    </div>
  </div>

 
  <div className="flex gap-8 text-gray-300 text-sm">
    <Link to="/">Home</Link>
    <Link to="/services">Services</Link>
    <Link to="/careers">Careers</Link>
    <Link to="/career-details">Career Details</Link>
    <Link to="/contact">Contact</Link>
  </div>


  <Link
    to="/contact"
    className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-500 transition"
  >
    Contact Us
  </Link>

</nav>

      <Outlet />
      <footer className="bg-black text-white px-12 py-10">
      
      
      <div className="flex items-center justify-between mb-8">

        
        <div className="flex items-center gap-3">
          <img src={calogo} alt="logo" className="w-10 h-10" />
          <div className="leading-tight">
            <p className="font-semibold">Catalyst</p>
            <p className="text-sm text-gray-400">Analytics</p>
          </div>
        </div>

      
        <div className="flex gap-8 text-gray-300 text-sm">
          <p>Home</p>
          <p>Services</p>
          <p>Portfolio</p>
          <p>About Us</p>
          <p>Careers</p>
        </div>

        
        <div className="border border-gray-700 rounded-xl p-2 flex gap-2">
          <div className="bg-[#111] p-3 rounded-md hover:bg-[#1a1a1a] cursor-pointer">
            <img  className="w-5 h-5" src={fb} />
          </div>

          <div className="bg-[#111] p-3 rounded-md hover:bg-[#1a1a1a] cursor-pointer">
            <img  className="w-5 h-5" src={twit} />
          </div>

          <div className="bg-[#111] p-3 rounded-md hover:bg-[#1a1a1a] cursor-pointer">
            <img  className="w-5 h-5" src={In}/>
          </div>
        </div>

      </div>

      
      <div className="flex justify-between items-center border-t border-gray-800 pt-6 text-gray-400 text-sm">

        <div className="flex items-center gap-2">
          <img  className="w-5 h-5" src={mlogo} />
          <span>contact@catalystanalytics.io</span>
        </div>

        <div className="flex items-center gap-2">
          <img  className="w-5 h-5" src={contact} />
          <span>+1 (469) 712-4672</span>
        </div>

        <div className="flex items-center gap-2">
          <img  className="w-5 h-5" src={loc} />
          <span>5511 Parkcrest Dr, Suite 103, Austin, TX 78731</span>
        </div>

      </div>

    
      <div className="flex justify-between items-center mt-6 text-gray-500 text-xs">

        <p>© 2025 Catalyst Analytics. All rights reserved.</p>

        <div className="flex gap-6">
          <p className="hover:text-white cursor-pointer">Privacy Policy</p>
          <p className="hover:text-white cursor-pointer">Terms of Service</p>
        </div>

      </div>

    </footer>
    </div>
  );
};

export default Layout;