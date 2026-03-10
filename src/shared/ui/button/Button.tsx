import { ButtonHTMLAttributes, PropsWithChildren } from "react";
import classNames from "classnames";

type ButtonVariant = "primary" | "ghost" | "danger";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  block?: boolean;
}

/**
 * 活动模板统一按钮。
 */
export function Button({
  variant = "primary",
  block = false,
  className,
  children,
  ...rest
}: PropsWithChildren<ButtonProps>) {
  return (
    <button
      className={classNames("ui-button", `ui-button--${variant}`, className, {
        "ui-button--block": block,
      })}
      {...rest}
    >
      {children}
    </button>
  );
}

