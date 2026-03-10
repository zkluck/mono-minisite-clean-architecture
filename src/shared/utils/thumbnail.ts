/**
 * 迁移自 mono-core 的缩略图能力。
 * 用于给 NOS 图片拼接 imageView / webp / thumbnail 参数。
 */
export function buildThumbnail(
  url: string,
  options?: {
    width?: number | string;
    isWebp?: boolean;
    isRem?: boolean;
  }
) {
  if (!url || typeof url !== "string") {
    return url;
  }

  if (url.includes(".webp") || url.includes(".gif")) {
    return url;
  }

  if (!url.includes("nosdn.127.net") && !url.includes("nos-jd.163yun.com")) {
    return url;
  }

  let width = options?.width;

  if (options?.isRem && Number(width) > 0) {
    width = Number(width) * 75;
  }

  const hasQueryParams = /[?&]([^=#]+)=/.test(url);
  let finalUrl = url;

  if (!finalUrl.includes("imageView")) {
    finalUrl = finalUrl + (hasQueryParams ? "&" : "?") + "imageView";
  }

  if (options?.isWebp && !finalUrl.includes("&type=webp")) {
    finalUrl += "&type=webp";
  }

  if (!finalUrl.includes("&thumbnail=")) {
    if (typeof width === "number" && width > 0) {
      finalUrl += `&thumbnail=${width}x0`;
    } else if (width) {
      finalUrl += `&thumbnail=${width}`;

      if (!finalUrl.includes("&enlarge=")) {
        finalUrl += "&enlarge=1";
      }
    }

    finalUrl += "&interlace=1";
  }

  return finalUrl;
}

