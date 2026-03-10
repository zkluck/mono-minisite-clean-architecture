type NotifyListener = (...args: unknown[]) => void;

export const platformBridge = {
  hasPlatform() {
    return typeof window !== "undefined" && !!window.platform;
  },

  closeWindow() {
    window.platform?.close_window?.();
  },

  closeActivity() {
    window.platform?.close_activity_window?.();
  },

  openActivityGroup(groupId: number) {
    window.platform?.open_activiey_group?.(groupId);
  },

  openUniversalLink(payload: string) {
    window.platform?.open_universal_link?.(payload);
  },

  openExternal(url: string) {
    window.platform?.external_open?.(url);
  },

  openActivityWindow(url: string, options?: { width?: number; height?: number }) {
    const { width = 1240, height = 860 } = options || {};
    this.openUniversalLink(
      JSON.stringify({
        link_type: 21,
        width,
        height,
        hide_title: false,
        hide_close: false,
        url,
      })
    );
  },

  getItemStatusByCfgkey(cfgKey: string) {
    return new Promise<number>((resolve) => {
      if (!window.platform?.get_item_status_by_cfgkey) {
        resolve(0);
        return;
      }

      window.platform.get_item_status_by_cfgkey(cfgKey, (value) => {
        resolve(value || 0);
      });
    });
  },

  getPlayerItemStatus(cfgId: number) {
    return new Promise<number>((resolve) => {
      if (!window.platform?.player_get_item_status) {
        resolve(0);
        return;
      }

      window.platform.player_get_item_status(cfgId, (value) => {
        resolve(value || 0);
      });
    });
  },

  subscribeNotify(listener: NotifyListener) {
    window.platform?.platform_notify?.connect?.(listener);

    return () => {
      window.platform?.platform_notify?.disconnect?.(listener);
    };
  },
};
