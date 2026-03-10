import * as React from "react";
import classNames from "classnames";

/**
 * 迁移自 mono-core 的输入框思路，并补了统一样式类名。
 */
export function Input({
  className,
  type = "text",
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={classNames("ui-input", className)}
      {...props}
    />
  );
}

