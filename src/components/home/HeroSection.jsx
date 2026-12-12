import React from 'react'
import { Button } from '../ui/Button'

const HeroSection = () => {
    return (
        <section className='relative overflow-hidden'>
            <img src="/imges/hero-Image.jpg" className='h-130 w-full object-cover object-[60%_center] md:h-160' />
            <div className='absolute inset-0 bg-linear-to-r from-foreground/75 via-foreground/40 to-transparent' />
            <div className='container-page absolute inset-0 flex items-end pb-10 md:items-center md:pb-0'>
                <div className='max-w-xl text-primary-foreground'>
                    <p className='mb-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground'>
                        Family Shopping Week · Up to 40% off
                    </p>
                    <h1 className='font-display text-4xl font-extrabold leading-[1.05] md:text-6xl'>Step Into Every Moment.</h1>
                    <p className=' mt-4 text-base opacity-90 md:text-lg'>Comfortable, stylish footwear for every member of your family.</p>
                    <div className='flex gap-2 mt-4'>
                        <Button variant='accent' size='lg'>Shop Men</Button>
                        <Button variant='secondary' size='lg'>Shop Women</Button>
                        <Button variant='secondary' size='lg'>Shop Kids</Button>
                    </div>
                </div>

            </div>
            <div className='absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/80 to-transparent p-3 text-primary-foreground md:p-6'>
                <p className='font-display text-lg font-bold md:text-3xl'>Men</p>
                <p className='hidden text-sm opacity-90 md:block'>Office to weekends</p>
            </div>
        </section>
    )
}

export default HeroSection
