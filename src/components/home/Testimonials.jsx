import React from 'react'
import SectionComponent from '../ui/SectionComponent'

export default function Testimonials() {
    return (
        <SectionComponent
            title={`What Families Say`}
            className={` grid grid-cols-2 lg:grid-cols-3`}>
            {[1, 2, 3].map((_, index) => (
                <div keys={index}>
                    <TestimonialsCard
                    />
                </div>
            ))}

        </SectionComponent>
    )
}

const TestimonialsCard = ({ keys }) => {
    return (
        <figure key={keys} className="rounded-xl border bg-card p-6 shadow-card">
            <p className="text-accent" aria-label="5 stars">
                ★★★★★
            </p>

            <blockquote className="mt-2 text-sm">
                “Bought school shoes for both kids and heels for myself. Great
                quality, and the exchange was so easy!”
            </blockquote>

            <figcaption className="mt-4 text-sm font-semibold">
                Priya S. ·{" "}
                <span className="text-success">
                    Verified buyer
                </span>
            </figcaption>
        </figure>
    )
}


