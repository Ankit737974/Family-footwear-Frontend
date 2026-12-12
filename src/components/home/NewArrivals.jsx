import React from 'react'
import SectionComponent from '../ui/SectionComponent'
import { HomePageCard } from './Cards/HomePageCard'

export default function NewArrivals() {
    return (
        <SectionComponent
            title={`Featured Products`}
            className={` grid grid-cols-2 lg:grid-cols-4`}>
            {[1, 2, 3, 4].map((_, index) => (
                <div keys={index}>
                    <HomePageCard />
                </div>
            ))}

        </SectionComponent>
    )
}


