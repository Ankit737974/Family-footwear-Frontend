import React from 'react'

export default function Footer() {
    return (
        <footer className="bg-sidebar text-sidebar-foreground">
            <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                <div>
                    <p className="font-display text-2xl font-bold">Family Footwear</p>
                    <p className="mt-2 max-w-xs text-sm opacity-75">
                        Comfortable, stylish footwear for every member of your family — since 1998.
                    </p>
                    <p className="mt-4 text-sm opacity-75">
                        Shop 12, Main Bazaar Road, Near Clock Tower, Sector 9, Your City – 110001
                    </p>
                    <p className="mt-1 text-sm opacity-75">
                        +91 98765 43210 · hello@familyfootwear.in
                    </p>
                </div>

                <div>
                    <p className="mb-3 font-semibold">Shop</p>
                    <ul className="space-y-2 text-sm opacity-80">
                        <li><a href="/category/men" className="hover:text-sidebar-primary">Men</a></li>
                        <li><a href="/category/women" className="hover:text-sidebar-primary">Women</a></li>
                        <li><a href="/category/kids" className="hover:text-sidebar-primary">Kids</a></li>
                        <li><a href="/offers" className="hover:text-sidebar-primary">Offers</a></li>
                        <li><a href="/products" className="hover:text-sidebar-primary">New Arrivals</a></li>
                    </ul>
                </div>

                <div>
                    <p className="mb-3 font-semibold">Help</p>
                    <ul className="space-y-2 text-sm opacity-80">
                        <li><a href="/faq" className="hover:text-sidebar-primary">FAQ</a></li>
                        <li><a href="/shipping-returns" className="hover:text-sidebar-primary">Shipping & Returns</a></li>
                        <li><a href="/size-guide" className="hover:text-sidebar-primary">Size Guide</a></li>
                        <li><a href="/account" className="hover:text-sidebar-primary">Track Order</a></li>
                    </ul>
                </div>

                <div>
                    <p className="mb-3 font-semibold">Company</p>
                    <ul className="space-y-2 text-sm opacity-80">
                        <li><a href="/about" className="hover:text-sidebar-primary">About Us</a></li>
                        <li><a href="/contact" className="hover:text-sidebar-primary">Contact</a></li>
                        <li><a href="/admin" className="hover:text-sidebar-primary">Admin</a></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-sidebar-border py-4 text-center text-xs opacity-60">
                © 2026 Family Footwear. Secure payments · UPI · Cards · Net Banking · COD
            </div>
        </footer>


    )
}
