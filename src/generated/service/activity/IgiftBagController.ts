/* eslint-disable */

export interface GetApiBundleListParams {
  limit?: number;
  /** 地图id */
  mapId?: number;
  /** 礼包名称 */
  name?: string;
  page?: number;
  /** 礼包code */
  sku?: string;
  start?: number;
}

export interface GiftBagResList {
  rows: GiftBagRes[];
  total: number;
}

export interface GiftBagRes {
  /** 商品价格(元) */
  displayPrice: number;
  /** 礼包id */
  id: number;
  /** 礼包名称 */
  name: string;
  /** 发布时间 */
  onlineTime: string;
  /** 礼包价格(钻石) */
  price: number;
  /** 礼包code */
  sku: string;
  /** 状态，0-未上架，1-上架中，2-下架，3-强制下架 */
  status: number;
}

export interface GetApiBundleIdDetailParams {
  /** id */
  id: number;
}

export interface GiftBagDetailRes {
  /** 是否可重复购买 0-否，1-是 */
  buyRepeat: number;
  /** 限量标志，0-无，1-限量 */
  countLimit: number;
  /** 礼包折扣 */
  discount: string;
  /** 礼包id */
  id: number;
  /** 限时结束时间 */
  limitEndTime: string;
  /** 是否可重复购买 0-否，1-是 */
  limitNum: number;
  /** 限时开始时间 */
  limitStartTime: string;
  /** 礼包名称 */
  name: string;
  /** 礼包原价 */
  originalPrice: number;
  /** 礼包商品信息 */
  productList: ProductRes[];
  /** 礼包code */
  sku: string;
  /** 限时标志，0-无，1-限时 */
  timeLimit: number;
}

export interface ProductRes {
  /** 消耗数量 */
  consumeQuantity: number;
  /** 消耗方式：TIME-时间，NUMBER-数量 */
  consumeType: string;
  /** 商品数量 */
  count: number;
  /** 有效期多少天 */
  expireDay: number;
  /** 商品id */
  id: number;
  /** itemCfgId */
  itemCfgId: string;
  /** 商品名称 */
  name: string;
  /** 支付类型1-钻石，2-积分， 3-金币 */
  payType: number;
  /** 商品价格(钻石) */
  price: number;
  /** 道具id */
  propId: number;
  /** sku */
  sku: string;
  /** 商品状态，0：新建，1：待审核，2：审核中，3：审核通过，4：审核不通过，5：已上架，6：未上架，7强制下架） */
  status: number;
  /** 类型 */
  type: string;
}
