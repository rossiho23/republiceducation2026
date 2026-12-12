/**
 * @file questionStore.ts
 * @description Pinia 題庫狀態管理庫
 * 負責所有題目的讀取、新增、修改、刪除、匯入、匯出及持久化儲存 (LocalStorage)。
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import {
  QuestionItem,
  StageGrade,
  SubjectType,
  OfficialQuestionBank,
  QuestionSyncStatus
} from '../types/quiz';
import { DEFAULT_QUESTIONS } from '../data/defaultQuestions';
import { hydrateQuestionItem } from '../utils/questionAssetResolver';

const STORAGE_KEY = 'REPUBLIC_QUIZ_CUSTOM_QUESTIONS_V1';
const OFFICIAL_VERSION_KEY = 'REPUBLIC_QUIZ_OFFICIAL_VERSION';

/**
 * 從 LocalStorage 讀取已記錄之官方題庫版本號
 * @returns {string} 已儲存之版本號，若無則回傳空字串
 */
function readSavedOfficialVersion(): string {
  if (typeof localStorage === 'undefined') return '';
  return localStorage.getItem(OFFICIAL_VERSION_KEY) || '';
}

/**
 * 將已同步的官方題庫版本號寫入 LocalStorage
 * @param {string} version 官方題庫版本號
 * @returns {void}
 */
function saveOfficialVersion(version: string): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(OFFICIAL_VERSION_KEY, version);
  } catch (e) {
    console.error('寫入官方題庫版本號失敗:', e);
  }
}

export const useQuestionStore = defineStore('questionStore', () => {
  /** 題庫集合 */
  const questions = ref<QuestionItem[]>([]);
  /** 已出過題目 ID 集合 (防止一局遊戲中重複出題) */
  const usedQuestionIds = ref<Set<string>>(new Set());
  /** 當前生效之官方題庫版本號 */
  const officialBankVersion = ref<string>(readSavedOfficialVersion() || 'offline-builtin');
  /** 官方題庫最後更新時間 */
  const officialBankUpdatedAt = ref<string>('');
  /** 遠端靜態題庫同步狀態 */
  const syncStatus = ref<QuestionSyncStatus>('idle');
  /** 最近一次自遠端成功載入的官方題目快取 */
  const latestOfficialQuestions = ref<QuestionItem[]>([]);

  /**
   * 讀取本機快取並非同步檢查遠端 `public/questions.json` 版本更新
   * @returns {void}
   */
  function initQuestions(): void {
    let loadedFromLocal = false;
    try {
      if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            questions.value = parsed;
            loadedFromLocal = true;
          }
        }
      }
    } catch (e) {
      console.warn('讀取本地題庫失敗，恢復預設題庫:', e);
    }

    if (!loadedFromLocal) {
      // 預設先載入內建種子題庫，確保離線或首幀 0 延遲就緒
      questions.value = [...DEFAULT_QUESTIONS];
      saveToStorage();
    }

    // 背景自動檢查遠端官方題庫檔版本並同步給所有玩家
    void syncOfficialQuestions(false);
  }

  /**
   * 自 GitHub Pages 靜態資源拉取 `questions.json` 並執行版本比對與自動刷新
   * 當遠端 `version` 與本機紀錄不同時，會自動替換官方題庫並保留單機 `isCustom === true` 的自訂題。
   * @param {boolean} [forceReplace=false] 是否強制整批覆蓋為遠端最新官方題庫
   * @returns {Promise<{ updated: boolean; version: string; count: number; fromRemote: boolean }>} 同步結果摘要
   */
  async function syncOfficialQuestions(
    forceReplace = false
  ): Promise<{ updated: boolean; version: string; count: number; fromRemote: boolean }> {
    syncStatus.value = 'syncing';
    try {
      const baseUrl = import.meta.env.BASE_URL || '/';
      const url = `${baseUrl}questions.json?t=${Date.now()}`;
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const parsed = (await response.json()) as Partial<OfficialQuestionBank>;
      if (
        typeof parsed.version !== 'string' ||
        parsed.version.trim().length === 0 ||
        !Array.isArray(parsed.questions) ||
        parsed.questions.length === 0
      ) {
        throw new Error('官方題庫檔格式不正確或題目為空');
      }

      const remoteVersion = parsed.version.trim();
      const hydratedRemote = parsed.questions.map((item) => ({
        ...hydrateQuestionItem(item),
        isCustom: false
      }));
      latestOfficialQuestions.value = hydratedRemote;

      const savedVersion = readSavedOfficialVersion();
      let updated = false;

      if (forceReplace) {
        questions.value = [...hydratedRemote];
        usedQuestionIds.value.clear();
        saveToStorage();
        saveOfficialVersion(remoteVersion);
        updated = true;
      } else if (savedVersion !== remoteVersion) {
        // 保留使用者單機手動新增或匯入的自訂題，僅更新官方題目部分
        const localCustom = questions.value.filter((q) => q.isCustom === true);
        questions.value = [...localCustom, ...hydratedRemote];
        usedQuestionIds.value.clear();
        saveToStorage();
        saveOfficialVersion(remoteVersion);
        updated = true;
      }

      officialBankVersion.value = remoteVersion;
      officialBankUpdatedAt.value = typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '';
      syncStatus.value = 'synced';

      return {
        updated,
        version: remoteVersion,
        count: hydratedRemote.length,
        fromRemote: true
      };
    } catch (e) {
      console.warn('拉取遠端官方題庫失敗，改以離線內建/快取題庫運行:', e);
      syncStatus.value = 'fallback';
      if (questions.value.length === 0) {
        questions.value = [...DEFAULT_QUESTIONS];
        saveToStorage();
      }
      return {
        updated: false,
        version: officialBankVersion.value,
        count: questions.value.length,
        fromRemote: false
      };
    }
  }

  /**
   * 將當前題庫持久化寫入瀏覽器 LocalStorage
   */
  function saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(questions.value));
    } catch (e) {
      console.error('寫入 LocalStorage 失敗:', e);
    }
  }

  /**
   * 匯入題目清單
   * @param {QuestionItem[]} newQuestions 新解析之題目陣列
   * @param {boolean} [overwrite=false] 是否覆蓋現有題庫 (true: 覆蓋, false: 追加合併)
   */
  function importQuestions(newQuestions: QuestionItem[], overwrite = false): void {
    if (overwrite) {
      questions.value = [...newQuestions];
    } else {
      // 避免重複 ID
      const existingIds = new Set(questions.value.map(q => q.id));
      const filteredNew = newQuestions.map(q => {
        if (existingIds.has(q.id)) {
          return { ...q, id: `imported-${Date.now()}-${Math.random().toString(36).substring(2, 7)}` };
        }
        return q;
      });
      questions.value = [...questions.value, ...filteredNew];
    }
    saveToStorage();
  }

  /**
   * 手動新增單筆題目
   * @param {QuestionItem} question 題目物件
   */
  function addQuestion(question: QuestionItem): void {
    questions.value.unshift(question);
    saveToStorage();
  }

  /**
   * 修改既有題目內容
   * @param {string} id 題目 ID
   * @param {Partial<QuestionItem>} updated 修改之欄位資料
   */
  function updateQuestion(id: string, updated: Partial<QuestionItem>): void {
    const idx = questions.value.findIndex(q => q.id === id);
    if (idx !== -1) {
      questions.value[idx] = { ...questions.value[idx], ...updated };
      saveToStorage();
    }
  }

  /**
   * 刪除指定題目
   * @param {string} id 題目 ID
   */
  function deleteQuestion(id: string): void {
    questions.value = questions.value.filter(q => q.id !== id);
    saveToStorage();
  }

  /**
   * 重設題庫回最新官方題庫資料（若尚未取得遠端快取則退回內建經典種子資料）
   * @returns {void}
   */
  function resetToDefault(): void {
    if (latestOfficialQuestions.value.length > 0) {
      questions.value = [...latestOfficialQuestions.value];
      saveOfficialVersion(officialBankVersion.value);
    } else {
      questions.value = [...DEFAULT_QUESTIONS];
    }
    saveToStorage();
    usedQuestionIds.value.clear();
  }

  /**
   * 清除已出題記錄 (新局開始時呼叫)
   */
  function clearUsedQuestions(): void {
    usedQuestionIds.value.clear();
  }

  /**
   * 依據學程階段與指定學科抽取一題題目
   * @param {StageGrade} stage 當前學程 (國小/國中/高中/大學)
   * @param {SubjectType} [subject] 指定學科 (可選)
   * @returns {QuestionItem | null} 隨機挑選之題目
   */
  function pickQuestion(stage: StageGrade, subject?: SubjectType): QuestionItem | null {
    // 優先挑選符合階段 (或通用) 且未被抽過的題目
    let pool = questions.value.filter(q => {
      const matchStage = q.stage === stage || q.stage === '通用';
      const matchSubject = subject ? q.subject === subject : true;
      const notUsed = !usedQuestionIds.value.has(q.id);
      return matchStage && matchSubject && notUsed;
    });

    // 若未抽過的題目耗盡，則放寬「未抽過」條件
    if (pool.length === 0) {
      pool = questions.value.filter(q => {
        const matchStage = q.stage === stage || q.stage === '通用';
        const matchSubject = subject ? q.subject === subject : true;
        return matchStage && matchSubject;
      });
    }

    // 若依然沒有題目，則放寬學程限制
    if (pool.length === 0) {
      pool = questions.value;
    }

    if (pool.length === 0) return null;

    const randomIndex = Math.floor(Math.random() * pool.length);
    const chosen = pool[randomIndex];
    usedQuestionIds.value.add(chosen.id);

    return chosen;
  }

  /**
   * 題庫統計資訊計算
   */
  const stats = computed(() => {
    const total = questions.value.length;
    const stageCounts: Record<string, number> = {};
    const subjectCounts: Record<string, number> = {};

    questions.value.forEach(q => {
      stageCounts[q.stage] = (stageCounts[q.stage] || 0) + 1;
      subjectCounts[q.subject] = (subjectCounts[q.subject] || 0) + 1;
    });

    return {
      total,
      stageCounts,
      subjectCounts,
      customCount: questions.value.filter(q => q.isCustom).length,
    };
  });

  return {
    questions,
    officialBankVersion,
    officialBankUpdatedAt,
    syncStatus,
    initQuestions,
    syncOfficialQuestions,
    importQuestions,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    resetToDefault,
    clearUsedQuestions,
    pickQuestion,
    stats
  };
});
