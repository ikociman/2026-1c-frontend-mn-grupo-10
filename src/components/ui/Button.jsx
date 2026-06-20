import styles from "./Button.module.css";

export default function Button({
    variant = "primary",
    className,
    type = "button",
    children,
    ...props
}) {
    const variantClass = variant === "secondary" ? styles.secondary : styles.primary;
    const classes = [styles.button, variantClass, className].filter(Boolean).join(" ");

    return (
        <button type={type} className={classes} {...props}>
            {children}
        </button>
    );
}