## [原仓库](https://git-zj.ot.netease.com/zhouxianfeng/swagger-trans-ts)

# swagger-trans-ts

通过`swagger-trans-ts`将 swagger 配置文件转译成 api ts 文件，以及相关 interface。前端直接引入相应的 api 文件，来编写业务代码。

## Installing

### Package manager

Using npm:

```
$ npm install swagger-trans-ts -g
```

Using yarn:

```
$ yarn add swagger-trans-ts -g
```

Using pnpm:

```
$ pnpm add swagger-trans-ts -g
```

## Example

1. 生成对应的 api 文件以及相应的 interface

```bash
$ swagger-trans-ts -o service -f ./swagger.json
```

当然，你可以只生成某一部分 api 文件，可以指定多个需要生成的 `tag`，`tag` 是 swagger 配置文件中的 `tag` 的 name。不指定就是生成全部

```bash
$ swagger-trans-ts -o service -f ./swagger.json 用户关系管理 登录相关
```

或者

```bash
$ swagger-trans-ts -o service -f http://xx.xx.xx.xx/xxx 用户关系管理 登录相关
```

2. 接入项目

```typescript
// request.ts
import axios, { AxiosStatic, AxiosRequestConfig } from "axios";
import { RequestService } from "./service/api";

const service = new RequestService<AxiosStatic, AxiosRequestConfig>({
  request: axios,
});
```

上面配置`<AxiosStatic, AxiosRequestConfig>`有利于下面`config`参数的类型推导

```typescript
import { service } from "./request";
const { data, code } = await service.getUserBaseInfoUsingGET(
  {
    email: "xxxx@163.com",
  },
  { headers: { token: "111" } }
);
```

同时，上面的 axios 可以替换成自定义请求方法，这里只要满足`FetchService`格式，都可以作为请方法传入

```typescript
export interface RequestConfig {
  url: string;
  method?: 'get' | 'post';
  data?: any;
  params?: any;
  config?: any;
}

export type Response<T> = Promise<{
  data: T;
  code: number;
}>;

export interface FetchService {
  (config: RequestConfig): Response<any>;
}
```



## swagger-trans-ts 相关功能如下

- `-b, --baseUrl` 请求库的 baseUrl
- `-o, --outDir` 生成文件输入文件夹路径 (default: "./")
- `-f, --file` 本地 swagger 路径或者远程 http，https 路径
- `-m, --method` 如果--file 指定了 http，https, 则可以通过--method 指定请求方法 (default: "get")
- `-M, --mode` 文件生成模式, (choices: "dispersion", "aggregation", default: "dispersion")
  - `dispersion` api 根据 tag 分文件生成
  - `aggregation` api 全部生成在一个文件
- `-t, --templateDir` 模板文件文件夹，这里文件夹目录规范需同swagger-trans-ts中默认模板文件夹相同。这里模板文件不用全部写，只写需要修改的ejs文件即可