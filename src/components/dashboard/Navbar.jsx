import { RiSunLine } from "@remixicon/react";
import profileImg from '../../assets/catProfile.png';


const Navbar = () => {
  return (
    <nav className='flex justify-between items-center'>
        <div>
            <h2 className='text-4xl font-semibold'>Hello, Balaram 👋</h2>
            <p className="py-0.5">Track your expenses and manage your money wisely.</p>
        </div>

        <div className='flex justify-center items-center gap-5'>
            <button className='border-2 cursor-pointer rounded-xl px-2 py-0.5'><RiSunLine /></button>
            <div className='w-11 h-11 rounded-full overflow-hidden object-cover'>
                <img src={profileImg} alt="" />
            </div>
        </div>
    </nav>
  )
}

export default Navbar
