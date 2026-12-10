import { NavLink } from 'react-router-dom';
import logo from '../assets/favicon.png'
import { RiHomeLine, RiMenuLine, RiAddLargeLine, RiSettings4Line, RiLogoutBoxRLine } from "@remixicon/react";



const Sidebar = () => {
  return (
    <div className='w-56 min-h-screen bg-sidebar py-3 px-2.5'>

        <div className='flex items-center flex-col'>
            <img src={logo} width={"120px"} alt="" />
            <h3 className='text-white font-medium text-2xl'>Expense<span className='text-primary font-bold'>Track</span></h3>
        </div>
    

        <div className='mt-5 pb-8 border-b-2 border-b-blue-200'>
            <ul >
                <li>
                    <NavLink to="/dashboard" className={({isActive}) => `flex items-center gap-4 text-white font-medium px-1.5 py-2.5 rounded-lg ${isActive ? "bg-primary text-white" : "text-gray-400 hover:bg-primary hover:text-white"}`}><RiHomeLine />Dashboard</NavLink>
                    
                </li>
                <li className='py-1'>
                    <NavLink to="transactions" className={({isActive}) => `flex items-center gap-4 text-white font-medium px-1.5 py-2.5 rounded-lg ${isActive ? "bg-primary text-white" : "text-gray-400 hover:bg-primary hover:text-white"}`}><RiMenuLine />Transactions</NavLink>
                </li>
                <li>
                    <NavLink to="/addTransactions" className={({isActive}) => `flex items-center gap-4 text-white font-medium px-1.5 py-2.5 rounded-lg ${isActive ? "bg-primary text-white" : "text-gray-400 hover:bg-primary hover:text-white"}`}><RiAddLargeLine />Add Transactions</NavLink>
                </li>

                <li className='py-1'>
                    <NavLink to="/settings" className={({isActive}) => `flex items-center gap-4 text-white font-medium px-1.5 py-2.5 rounded-lg ${isActive ? "bg-primary text-white" : "text-gray-400 hover:bg-primary hover:text-white"}`}><RiSettings4Line />Settings</NavLink>
                </li>
            </ul>
        </div>

        <div className='mt-8'>
            <NavLink to="/logout" className={({isActive}) => `flex items-center gap-4 text-white font-medium px-1.5 py-2.5 rounded-lg ${isActive ? "bg-primary text-white" : "text-gray-400 hover:bg-primary hover:text-white"}`}><RiLogoutBoxRLine />Logout</NavLink>
        </div>
    </div>
  )
}

export default Sidebar
