import React from 'react'

export default function Offer() {
    return (
        <section className="bg-cream py-12">
            <div className="container-page flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="section-title">Get ₹100 off your first order</h2>
                    <p className="text-muted-foreground">
                        New arrivals, festive offers and school-season deals — straight to your inbox.
                    </p>
                </div>

                <form className="w-full md:w-auto" noValidate>
                    <div className="flex gap-2">
                        <label htmlFor="nl" className="sr-only">Email</label>
                        <input
                            id="nl"
                            type="email"
                            placeholder="Your email address"
                            className="h-12 w-full rounded-lg border bg-card px-4 aria-invalid:border-destructive md:w-80"
                        />
                        <button
                            type="submit"
                            className="h-12 rounded-lg bg-primary px-7 text-base font-semibold text-primary-foreground shadow transition-all hover:bg-primary/90 active:scale-[0.98]"
                        >
                            Subscribe
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}
