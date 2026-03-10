/* eslint-disable */

export interface GetApiActivityFind_user_infoParams {
  /** 占位符，不传值，请忽略 */
  __placeholder__?: number;
}

export enum educationEnum {
  JUNIOR_COLLEGE = "JUNIOR_COLLEGE",
  UNDERGRADUATE = "UNDERGRADUATE",
  GRADUATE = "GRADUATE",
  DOCTOR = "DOCTOR",
  OTHER = "OTHER",
}

export interface ActivityUserRes {
  /** 出生年月 */
  birthDate: string;
  /** 开发平台 */
  codePlatform: string;
  /** 学院 */
  college: string;
  /** 编辑器手机号 */
  editorPhone: string;
  /** 学历 */
  education: educationEnum;
  /** 邮箱 */
  email: string;
  /** 毕业年月 */
  graduationDate: string;
  /** id */
  id: number;
  /** 邀请码 */
  invitationCode: string;
  /** 专业 */
  major: string;
  /** 姓名 */
  name: string;
  /** 昵称 */
  nickName: string;
  /** 手机号 */
  phone: string;
  /** 项目经历 */
  projectExperience: ProjectExperience[];
  /** 简历URL */
  resumeUrl: string;
  /** 学校 */
  school: string;
  /** 自我介绍 */
  selfIntroduction: string;
  /** 性别 0表示女,1表示男,2表示未知 */
  sex: number;
  /** 类型 1表示高校赛道,2表示社会赛道 */
  type: number;
}

export interface ProjectExperience {
  /** 项目内容 */
  content: string;
  /** 项目结束日期 */
  endDate: string;
  /** 项目开始日期 */
  startDate: string;
}

export interface GetApiActivityFind_user_statusParams {
  /** 占位符，不传值，请忽略 */
  __placeholder__?: number;
}

export enum statusEnum {
  UN_REGISTERED = "UN_REGISTERED",
  REGISTERED = "REGISTERED",
  JOIN_ON_LINE_TRAINING = "JOIN_ON_LINE_TRAINING",
  UN_JOIN_ON_LINE_TRAINING = "UN_JOIN_ON_LINE_TRAINING",
  JOIN_SUMMER_CAMP = "JOIN_SUMMER_CAMP",
  UN_JOIN_SUMMER_CAMP = "UN_JOIN_SUMMER_CAMP",
  PASS_WORKS = "PASS_WORKS",
  UN_PASS_WORKS = "UN_PASS_WORKS",
  FINISH_OFF_LINE_DEVELOP = "FINISH_OFF_LINE_DEVELOP",
  UN_FINISH_OFF_LINE_DEVELOP = "UN_FINISH_OFF_LINE_DEVELOP",
  PASS_ON_LINE_DEFENSE = "PASS_ON_LINE_DEFENSE",
  UN_PASS_ON_LINE_DEFENSE = "UN_PASS_ON_LINE_DEFENSE",
  FINISH_COURSE = "FINISH_COURSE",
  FINISH_FLOW = "FINISH_FLOW",
}

export interface ActivityUserStatusRes {
  /** 用户id */
  aid: string;
  /** 是否能编辑报名信息 */
  canEdit: boolean;
  /** 是否完成作品上传 */
  finishUpload: boolean;
  /** 流程状态 true:进行中 false:流程结束 */
  process: boolean;
  /** 状态 */
  status: statusEnum;
  /** 类型 */
  type: number;
}
