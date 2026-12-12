/**
 * @file questionAssetResolver.ts
 * @description 題庫內建視覺像素資源代號與 Data URL 雙向轉換工具
 * 負責將靜態題庫 JSON 中的 `builtin:*` 短代號還原為內建 16-Bit SVG 像素圖片，
 * 並在匯出官方同步題庫檔時將內建圖片轉回短代號，保持 JSON 檔簡潔易讀。
 */

import { QuestionItem } from '../types/quiz';
import { PIXEL_TATUNG_COOKER, PIXEL_FAMICOM } from '../assets/pixelArt';

/** 內建視覺資源代號與圖片資料對照表 */
const BUILTIN_VISUAL_ASSETS: Record<string, string> = {
  'builtin:PIXEL_TATUNG_COOKER': PIXEL_TATUNG_COOKER,
  'builtin:PIXEL_FAMICOM': PIXEL_FAMICOM
};

/**
 * 將內建視覺資源代號還原為可渲染之圖片 URL 或 Data URL
 * @param {string | undefined} url 題目原始圖片欄位（可能為 `builtin:*` 代號或一般網址）
 * @returns {string | undefined} 還原後可直接於 `<img>` 顯示的圖片網址
 */
export function resolveVisualAssetUrl(url?: string): string | undefined {
  if (!url) return url;
  return BUILTIN_VISUAL_ASSETS[url] ?? url;
}

/**
 * 將內建 SVG Data URL 序列化回精簡的 `builtin:*` 短代號
 * @param {string | undefined} url 題目當前圖片網址或 Data URL
 * @returns {string | undefined} 若符合內建像素資源則回傳對應代號，否則原樣回傳
 */
export function serializeVisualAssetUrl(url?: string): string | undefined {
  if (!url) return url;
  for (const [token, assetUrl] of Object.entries(BUILTIN_VISUAL_ASSETS)) {
    if (url === assetUrl) {
      return token;
    }
  }
  return url;
}

/**
 * 還原單筆題目的內建像素圖片資源（於載入或匯入題庫時呼叫）
 * @param {QuestionItem} item 原始題目資料物件
 * @returns {QuestionItem} 完成圖片資源還原的新題目物件
 */
export function hydrateQuestionItem(item: QuestionItem): QuestionItem {
  if (!item.visualImageUrl) {
    return { ...item };
  }
  return {
    ...item,
    visualImageUrl: resolveVisualAssetUrl(item.visualImageUrl)
  };
}

/**
 * 將單筆題目正規化為可寫入 `public/questions.json` 的乾淨官方題庫格式
 * @param {QuestionItem} item 題目資料物件
 * @returns {QuestionItem} 移除單機 `isCustom` 標記並轉回 `builtin:*` 代號的官方題目物件
 */
export function serializeQuestionForBank(item: QuestionItem): QuestionItem {
  const normalized: QuestionItem = { ...item };
  delete normalized.isCustom;
  if (normalized.visualImageUrl) {
    normalized.visualImageUrl = serializeVisualAssetUrl(normalized.visualImageUrl);
  }
  return normalized;
}
