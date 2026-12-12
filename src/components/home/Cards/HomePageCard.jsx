import Link from 'next/link'
import { HeartIcons, SvgStar } from '@/components/icons/icons'
import { Button } from '@/components/ui/Button'


export const HomePageCard = ({ index }) => {
    return (
        <div key={index} className='group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-card transition hover:-translate-y-0.5 hover:shadow-lift'>
            <Link href={`/`} className='relative block aspect-square overflow-hidden bg-muted'>
                <img src='/imges/formal-men.jpg' alt='' className='absolute inset-0 h-full w-full object-cover transition duration-500  lg:group-hover:scale-105' />
                <span className='absolute left-2 top-2 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide bg-primary text-primary-foreground'>Trading</span>
            </Link>
            <button className='absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-card/90 shadow transition hover:scale-110'><HeartIcons /></button>
            <div className="flex flex-1 flex-col gap-1.5 p-3">
                {/* Brand */}
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Stride
                </p>

                {/* Product Name */}
                <a
                    className="line-clamp-1 text-sm font-semibold hover:text-primary md:text-base"
                    href="/products/urban-court-classic"
                >
                    Urban Court Classic
                </a>

                {/* Rating */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1 rounded bg-success px-1.5 py-0.5 text-xs font-bold text-primary-foreground">
                        4.5
                        <SvgStar className={`size-3 text-primary-foreground`} />
                    </span>

                    (812)
                </div>

                {/* Price */}
                <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-base font-bold">
                        ₹1,499
                    </span>

                    <span className="text-xs text-muted-foreground line-through">
                        ₹2,499
                    </span>

                    <span className="text-xs font-bold text-accent">
                        40% off
                    </span>
                </div>

                {/* Available Colours */}
                <div
                    className="flex gap-1.5"
                    aria-label="Available colours"
                >
                    <span
                        className="size-3.5 rounded-full border"
                        style={{
                            background: "oklch(0.38 0.13 18)",
                        }}
                    />

                    <span
                        className="size-3.5 rounded-full border"
                        style={{
                            background: "oklch(0.24 0.01 40)",
                        }}
                    />
                </div>

                {/* Quick Add */}
                <div className="mt-auto pt-2">
                    <Button variant='primary_outline' size='sm' className='w-full'>Quick add</Button>
                </div>
            </div>
        </div>
    )
}