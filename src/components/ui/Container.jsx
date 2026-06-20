import styles from "./Container.module.css";

export default function Container({ className, children, ...props }) {
  const classes = [styles.container, className].filter(Boolean).join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}