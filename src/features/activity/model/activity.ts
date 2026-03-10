export interface ActivityTask {
  code: string;
  title: string;
  status: "todo" | "done" | "claimed";
}

export interface ActivityUserInfo {
  playerId: number;
  nickname: string;
  amount: number;
  remark: string;
  tasks: ActivityTask[];
}

