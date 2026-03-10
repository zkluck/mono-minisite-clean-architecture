/**
 * 页面级空态占位。
 */
export function EmptyState(props: { title?: string; description?: string }) {
  return (
    <div className="state-panel">
      <strong>{props.title || "暂无数据"}</strong>
      <p>{props.description || "当前还没有可展示的内容。"}</p>
    </div>
  );
}

