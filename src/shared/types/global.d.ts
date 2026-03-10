export {};

declare global {
  interface Window {
    platform?: {
      close_window?: () => void;
      close_activity_window?: () => void;
      open_activiey_group?: (groupId: number) => void;
      open_universal_link?: (payload: string) => void;
      external_open?: (url: string) => void;
      get_item_status_by_cfgkey?: (
        cfgKey: string,
        callback: (value: number) => void
      ) => void;
      player_get_item_status?: (
        cfgId: number,
        callback: (value: number) => void
      ) => void;
      platform_notify?: {
        connect?: (listener: (...args: unknown[]) => void) => void;
        disconnect?: (listener: (...args: unknown[]) => void) => void;
      };
    };
  }
}
