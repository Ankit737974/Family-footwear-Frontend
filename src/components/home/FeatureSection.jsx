import React from 'react'
import SectionComponent from '../ui/SectionComponent'
import { HomePageCard } from './Cards/HomePageCard'

export default function FeatureSection() {
    return (
        <SectionComponent
            title={`Featured Products`}
            className={` grid grid-cols-2 lg:grid-cols-3`}>
            {[1, 2, 3, 4].map((index) => (
                <div key={index}>
                    <HomePageCard />'
                </div>
            ))}

        </SectionComponent>
    )
}


