const variants = {
    primary: ` bg-primary text-primary-foreground shadow hover:bg-primary/90 `,
    primary_outline: `border text-primary border-primary hover:text-primary-foreground shadow hover:bg-primary/90 `,
    secondary: ` bg-secondary text-secondary-foreground hover:bg-secondary/80 `,
    accent: ` bg-accent text-accent-foreground shadow hover:bg-accent/90 `,
    outline: ` border border-border bg-transparent text-foreground hover:bg-secondary `,
    ghost: ` bg-transparent text-foreground hover:bg-secondary `,
    danger: ` bg-destructive text-destructive-foreground shadow hover:bg-destructive/90 `,
};
const sizes = {
    sm: ` h-9 px-4 text-sm `,
    md: ` h-10 px-5 text-sm `,
    lg: ` h-12 px-7 text-base `,
    xl: ` h-14 px-8 text-base `,
};
export function Button({
    children,
    className = "",
    variant = "primary",
    size = "md",
    type = "button",
    disabled = false,
    loading = false,
    onClick,
    ...props
}) {
    return (
        <button
            type={type}
            disabled={disabled || loading}
            onClick={onClick}
            className={` inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold cursor-pointer transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className} `}
            {...props}
        >
            {" "}
            {loading ? "Loading..." : children}{" "}
        </button>
    );
}
