import Link from 'next/link'
import React from 'react'
import { CartIcons, Cevrondouwn, HeartIcons, HemburgerMenu, PersonIcon, SearchIcons } from '../icons/icons'

const nav = [
    {
        title: "Men"
    },
    {
        title: "Women"
    },
    {
        title: "Kids"
    },
    {
        title: "Catagories"
    },
    {
        title: "New Arrivals"
    },
    {
        title: "Offers"
    },
]

function Navbar() {
    return (
        <div>
            <div className='font-sans bg-primary py-2 text-center text-xs font-medium text-primary-foreground sm:text-sm'>Free Shipping on Orders Above ₹999     •     Easy 7-Day Returns</div>
            <div className='border-b border-border  backdrop:blur sticky top-0 z-40 bg-background container-page grid h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 lg:flex lg:justify-between'>
                {/* Logo */}
                <button className='grid size-10 place-items-center lg:hidden'>
                    <HemburgerMenu className={`size-4`} />
                </button>
                <div className='justify-self-center lg:justify-self-auto'>
                    <Link href="/" className='flex shrink-0 items-center gap-2 '>
                        <span className='font-display bg-primary text-primary-foreground font-bold rounded-lg text-lg grid size-9 place-items-center'>FF</span>

                        <span className='font-display text-lg font-bold leading-none text-primary'>Family
                            <br className='sm:hidden' />
                            <span className='sm:ml-1 text-lg text-foreground'>Footwear</span></span>
                    </Link></div>
                {/* navbar */}
                <nav className='hidden items-center gap-1 lg:flex'>
                    {nav.map((item, index) => {
                        return (
                            <div key={index}>
                                <Link href="/" className={`font-sans font-semibold text-sm hover:text-primary py-2 px-3 flex items-center gap-1 ${item.title === "Offers" ? "text-accent" : "text-foreground"}`}>{item.title}
                                    <Cevrondouwn className={`size-3 ${index < 3 ? "" : "hidden"} `} />
                                </Link>
                            </div>
                        )
                    })}
                </nav>
                {/* Search */}
                <div className='flex items-center gap-1 '>
                    <button className='h-10 items-center gap-2 rounded-lg border bg-card px-3 text-sm text-muted-foreground hover:border-primary md:flex lg:w-56'>
                        <SearchIcons className={`size-4`} />
                        <span className='hidden md:inline'>Search footwear...</span>
                    </button>
                    <Link href="/" className='p-3 rounded-md hover:bg-secondary hidden sm:flex'><PersonIcon className={`size-5`} /></Link>
                    <Link href="/" className='p-3 rounded-md hover:bg-secondary'><HeartIcons className={`size-5`} /></Link>
                    <Link href="/" className='p-3 rounded-md hover:bg-secondary'><CartIcons className={`size-5`} /></Link>
                </div>


            </div>
        </div>
    )
}

export default Navbar
