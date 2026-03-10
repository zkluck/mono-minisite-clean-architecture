import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import classNames from "classnames";

/**
 * 迁移自 mono-core 的 Label 封装。
 */
export function Label({
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={classNames("ui-label", className)}
      {...props}
    />
  );
}

