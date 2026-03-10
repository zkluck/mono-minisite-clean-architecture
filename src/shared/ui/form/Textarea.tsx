import * as React from "react";
import classNames from "classnames";

/**
 * 补充模板常用的多行输入能力。
 */
export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={classNames("ui-textarea", className)}
      {...props}
    />
  );
}

