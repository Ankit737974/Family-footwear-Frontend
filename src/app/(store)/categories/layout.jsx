import Image from "next/image";
import Link from "next/link";

const categories = [
    { name: "Sneakers", slug: "sneakers" },
    { name: "Sports Shoes", slug: "sports-shoes" },
    { name: "Formal Shoes", slug: "formal-shoes" },
    { name: "Sandals", slug: "sandals" },
    { name: "Slippers", slug: "slippers" },
    { name: "Heels", slug: "heels" },
    { name: "Flats", slug: "flats" },
    { name: "School Shoes", slug: "school-shoes" },
];

const filters = {
    gender: ["Men", "Women", "Kids"],
    category: [
        "Sneakers",
        "Sports Shoes",
        "Formal Shoes",
        "Sandals",
        "Slippers",
        "Heels",
        "Flats",
        "School Shoes",
    ],
    brand: ["Stride", "Paceline", "Walkwell", "Homey"],
    price: ["Under ₹500", "₹500 – ₹999", "₹1,000 – ₹1,999", "₹2,000+"],
    size: ["6", "7", "8", "9", "10", "11"],
    rating: ["4★ & above", "3★ & above"],
    discount: ["30% or more", "40% or more"],
};

export default function CategoryLayout({ children }) {
    return (
        <div className='pb-16'>
            <section className="bg-cream">
                <div className="container-page grid items-center gap-6 py-8 md:grid-cols-[1fr_320px]">
                    <div>
                        <nav
                            aria-label="Breadcrumb"
                            className="py-4 text-sm text-muted-foreground"
                        >
                            <ol className="flex flex-wrap items-center gap-1.5">
                                <li className="flex items-center gap-1.5">
                                    <Link href="/" className="hover:text-primary">
                                        Home
                                    </Link>
                                </li>

                                <li className="flex items-center gap-1.5">
                                    <span aria-hidden="true">/</span>
                                    <span
                                        aria-current="page"
                                        className="font-medium text-foreground"
                                    >
                                        Men
                                    </span>
                                </li>
                            </ol>
                        </nav>

                        <h1 className="font-display text-4xl font-extrabold text-primary md:text-5xl">
                            Men
                        </h1>

                        <p className="mt-3 max-w-xl text-muted-foreground">
                            Discover men's footwear for every occasion — from everyday
                            comfort to festive style, all at family-friendly prices.
                        </p>

                        <p className="mt-2 text-sm font-semibold">
                            6 products
                        </p>
                    </div>

                    <Image
                        src="/imges/formal-men.jpg"
                        alt=""
                        width={320}
                        height={320}
                        className="hidden aspect-square w-full rounded-2xl object-cover md:block"
                    />
                </div>
            </section>
            <div className="container-page">

                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-5">
                    {categories.map((category) => (
                        <Link
                            key={category.slug}
                            href={`/categories/${category.slug}`}
                            className="shrink-0 rounded-full border bg-card px-4 py-2 text-sm font-semibold hover:border-primary hover:text-primary"
                        >
                            {category.name}
                        </Link>
                    ))}
                </div>
                <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
                    <aside className="hidden lg:block" aria-label="Filters">
                        <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-auto pr-2">
                            <div className="flex items-center justify-between">
                                <p className="font-display text-lg font-bold">Filters</p>
                            </div>

                            {/* Gender */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Gender
                                </summary>

                                <div className="mt-2">
                                    {filters.gender.map((item) => (
                                        <label
                                            key={item}
                                            className="flex cursor-pointer items-center gap-2 py-1 text-sm"
                                        >
                                            <input type="checkbox" className="size-4 accent-primary" />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </details>

                            {/* Category */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Category
                                </summary>

                                <div className="mt-2">
                                    {filters.category.map((item) => (
                                        <label
                                            key={item}
                                            className="flex cursor-pointer items-center gap-2 py-1 text-sm"
                                        >
                                            <input type="checkbox" className="size-4 accent-primary" />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </details>

                            {/* Brand */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Brand
                                </summary>

                                <div className="mt-2">
                                    {filters.brand.map((item) => (
                                        <label
                                            key={item}
                                            className="flex cursor-pointer items-center gap-2 py-1 text-sm"
                                        >
                                            <input type="checkbox" className="size-4 accent-primary" />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </details>

                            {/* Price */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Price
                                </summary>

                                <div className="mt-2">
                                    {filters.price.map((item) => (
                                        <label
                                            key={item}
                                            className="flex items-center gap-2 py-1 text-sm"
                                        >
                                            <input
                                                type="radio"
                                                name="price"
                                                className="size-4 accent-primary"
                                            />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </details>

                            {/* Size */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Size (UK)
                                </summary>

                                <div className="mt-2">
                                    <div className="flex flex-wrap gap-1.5">
                                        {filters.size.map((item) => (
                                            <button
                                                key={item}
                                                type="button"
                                                aria-pressed="false"
                                                className="h-9 min-w-9 rounded-md border px-2 text-sm aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                                            >
                                                {item}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </details>

                            {/* Rating */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Rating
                                </summary>

                                <div className="mt-2">
                                    {filters.rating.map((item) => (
                                        <label
                                            key={item}
                                            className="flex items-center gap-2 py-1 text-sm"
                                        >
                                            <input
                                                type="radio"
                                                name="rating"
                                                className="size-4 accent-primary"
                                            />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </details>

                            {/* Discount */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Discount
                                </summary>

                                <div className="mt-2">
                                    {filters.discount.map((item) => (
                                        <label
                                            key={item}
                                            className="flex items-center gap-2 py-1 text-sm"
                                        >
                                            <input
                                                type="radio"
                                                name="discount"
                                                className="size-4 accent-primary"
                                            />
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            </details>

                            {/* Availability */}
                            <details open className="border-b py-3">
                                <summary className="cursor-pointer list-none font-semibold">
                                    Availability
                                </summary>

                                <div className="mt-2">
                                    <label className="flex cursor-pointer items-center gap-2 py-1 text-sm">
                                        <input type="checkbox" className="size-4 accent-primary" />
                                        In stock only
                                    </label>
                                </div>
                            </details>
                        </div>
                    </aside>
                    {children}
                </div>
            </div>
        </div>
    )
}
