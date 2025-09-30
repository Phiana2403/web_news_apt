import { MenuIcon, X } from 'lucide-react'
import { useState } from 'react'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false)

  return (
   <>
    <nav className='z-10 border-b-2 border-white flex bg-green-800 w-screen h-16 fixed top-0 left-0 items-center justify-between px-4'>
        <div className='text-white font-bold text-2xl'>Detail Berita</div>

        <ul className='hidden gap-6 text-white md:flex'>
            <li><a href="/">Beranda</a></li>
            <li><a href="#lainnya" className='mr-10'>Berita</a></li>
        </ul>

        <button className="md:hidden inline-flex w-6 h-6 relative cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            <MenuIcon className={`text-white w-6 h-6 absolute transition-all duration-200 ${isOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'}`} />
            <X className= {`text-white w-6 h-6 absolute transition-all duration-200 ${isOpen ? 'opacity-100 rotate-90' : 'opacity-0 rotate-0'}`}/>
        </button>
    </nav>

    <div className={`fixed top-16 left-0 w-full py-4 bg-green-800 z-50 transition-all duration-200 ${isOpen ? 'block' : 'hidden'}`}>
        <ul className='flex flex-col text-white items-center gap-4'>
            <li><a href="/" className='mt-6'>Beranda</a></li>
            <li><a href="#lainnya">Berita</a></li>
        </ul>
    </div>
   </>
  )
}

export default Navbar