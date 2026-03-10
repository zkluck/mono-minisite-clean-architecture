import { createContext, PropsWithChildren, useContext, useEffect } from "react";
import { initApp } from "@/app/bootstrap/initApp";
import { AppConfigStore, AppConfig } from "@/shared/config/appConfig";

const AppConfigContext = createContext<AppConfig>(AppConfigStore);

export function AppProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    // 应用启动时只初始化一次全局配置和埋点。
    initApp();
  }, []);

  return (
    <AppConfigContext.Provider value={AppConfigStore}>
      {children}
    </AppConfigContext.Provider>
  );
}

export function useAppConfig() {
  return useContext(AppConfigContext);
}
