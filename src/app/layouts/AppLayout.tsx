import { NavLink, Outlet } from "react-router-dom";
import { useAppConfig } from "@/app/providers/AppProvider";
import { MessageViewport } from "@/shared/ui/message";

/**
 * 统一页面壳层。
 * 新活动如果没有特殊需求，建议直接复用这里的头部、导航和页脚结构。
 */
export function AppLayout() {
  const config = useAppConfig();

  return (
    <>
      <div className="app-frame">
        <header className="app-header">
          <div>
            <span className="eyebrow">ACTIVITY TEMPLATE</span>
            <h1 className="app-title">{config.appName}</h1>
          </div>
          <nav className="app-nav">
            <NavItem to="/" label="活动首页" />
            <NavItem to="/playground" label="共享模块演示" />
          </nav>
        </header>

        <Outlet />

        <footer className="app-footer">
          <span>活动编码：{config.activityCode}</span>
          <span>Mock：{config.enableMock ? "开启" : "关闭"}</span>
          <span>路由模式：HashRouter</span>
        </footer>
      </div>

      <MessageViewport />
    </>
  );
}

function NavItem(props: { to: string; label: string }) {
  return (
    <NavLink
      className={({ isActive }) =>
        isActive ? "app-nav__item app-nav__item--active" : "app-nav__item"
      }
      to={props.to}
      end={props.to === "/"}
    >
      {props.label}
    </NavLink>
  );
}
