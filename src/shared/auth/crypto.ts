import CryptoJS from "crypto-js";

/**
 * 迁移自旧 mono-core 的加解密能力。
 * 主要用于兼容历史平台的 Cookie 登录态解密。
 */
export class Crypto {
  private readonly iv = "23BC2A4111234DEF";

  constructor(
    private readonly value: string,
    private readonly secret: string
  ) {}

  encode() {
    try {
      const encrypted = CryptoJS.AES.encrypt(this.value, this.secret, {
        iv: CryptoJS.enc.Utf8.parse(this.iv),
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }).toString();

      return CryptoJS.enc.Base64.stringify(
        CryptoJS.enc.Utf8.parse(encrypted)
      );
    } catch {
      return "";
    }
  }

  decode() {
    try {
      const decoded = CryptoJS.enc.Base64.parse(this.value).toString(
        CryptoJS.enc.Utf8
      );

      const bytes = CryptoJS.AES.decrypt(decoded, this.secret, {
        iv: CryptoJS.enc.Utf8.parse(this.iv),
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      });

      return bytes.toString(CryptoJS.enc.Utf8);
    } catch {
      return "";
    }
  }
}

