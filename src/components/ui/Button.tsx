import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    children: ReactNode;
};

export default function Button({
    variant = "primary",
    className,
    type = "button",
    children,
    ...props
}: ButtonProps) {
    const variantClass = variant === "secondary" ? styles.secondary : styles.primary;
    const classes = [styles.button, variantClass, className].filter(Boolean).join(" ");

    return (
        <button type={type} className={classes} {...props}>
            {children}
        </button>
    );
}