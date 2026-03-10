/**
 * 页面级加载占位。
 */
export function LoadingState(props: { title?: string; description?: string }) {
  return (
    <div className="state-panel">
      <strong>{props.title || "加载中"}</strong>
      <p>{props.description || "正在准备活动数据，请稍候。"}</p>
    </div>
  );
}

