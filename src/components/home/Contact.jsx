import React from 'react'
import { SvgMapPin, SvgPhone } from '../icons/icons'

export default function Contact() {
    return (
        <section className="container-page pb-14">
            <div className="grid overflow-hidden rounded-3xl border bg-card md:grid-cols-2">
                {/* Store Image */}
                <img
                    src="/imges/store-Image.jpg"
                    alt="Inside the Family Footwear store"
                    loading="lazy"
                    className="h-64 w-full object-cover md:h-full"
                />

                {/* Store Details */}
                <div className="p-6 md:p-10">
                    <h2 className="section-title">
                        Visit Our Store
                    </h2>

                    {/* Address */}
                    <p className="mt-3 flex gap-2 text-muted-foreground">
                        <SvgMapPin
                            className=" size-5 shrink-0 text-primary"
                            aria-hidden="true"
                        />

                        <span>
                            Shop 12, Main Bazaar Road, Near Clock Tower,
                            Sector 9, Your City – 110001
                        </span>
                    </p>

                    {/* Opening Hours */}
                    <p className="mt-2 text-sm text-muted-foreground">
                        Mon–Sat 10:00 AM – 9:00 PM · Sun 11:00 AM – 7:00 PM
                    </p>

                    {/* Actions */}
                    <div className="mt-6 flex flex-wrap gap-2">
                        {/* Call */}
                        <a
                            href="tel:+919876543210"
                            className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow transition-all hover:bg-primary/90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <SvgPhone
                                className="size-4 shrink-0"
                                aria-hidden="true"
                            />

                            Call
                        </a>

                        {/* Get Directions */}
                        <a
                            href="https://maps.google.com"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-input bg-card px-4 py-2 text-sm font-semibold shadow-sm transition-all hover:border-primary hover:text-primary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            <SvgMapPin
                                className="size-4 shrink-0"
                                aria-hidden="true"
                            />

                            Get Directions
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}


