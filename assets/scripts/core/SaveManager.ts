/**
 * SaveManager - 存档管理
 * 处理游戏数据的保存和读取
 */

import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;

export interface SaveData {
    gold: number;
    level: number;
    industries: IndustryData[];
    achievements: string[];
    lastSaveTime: number;
    totalPlayTime: number;
    totalClicks: number;
}

export interface IndustryData {
    id: string;
    name: string;
    level: number;
    count: number;
    baseOutput: number;
}

const SAVE_KEY = 'idle_tycoon_save';
const AUTO_SAVE_INTERVAL = 30; // 自动保存间隔（秒）

@ccclass('SaveManager')
export class SaveManager extends Component {
    private autoSaveTimer: number = 0;

    /**
     * 保存游戏
     */
    public save(data: SaveData): boolean {
        try {
            data.lastSaveTime = Date.now();
            const json = JSON.stringify(data);
            localStorage.setItem(SAVE_KEY, json);
            console.log('💾 游戏保存成功');
            return true;
        } catch (e) {
            console.error('❌ 保存失败:', e);
            return false;
        }
    }

    /**
     * 读取游戏
     */
    public load(): SaveData | null {
        try {
            const raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return null;

            const data: SaveData = JSON.parse(raw);
            console.log('📂 游戏读取成功');
            return data;
        } catch (e) {
            console.error('❌ 读取失败:', e);
            return null;
        }
    }

    /**
     * 检查是否有存档
     */
    public hasSave(): boolean {
        return localStorage.getItem(SAVE_KEY) !== null;
    }

    /**
     * 删除存档
     */
    public deleteSave(): void {
        localStorage.removeItem(SAVE_KEY);
        console.log('🗑️ 存档已删除');
    }

    /**
     * 获取存档大小
     */
    public getSaveSize(): number {
        const raw = localStorage.getItem(SAVE_KEY);
        return raw ? new Blob([raw]).size : 0;
    }

    update(dt: number) {
        // 自动保存
        this.autoSaveTimer += dt;
        if (this.autoSaveTimer >= AUTO_SAVE_INTERVAL) {
            this.autoSaveTimer = 0;
            // TODO: 触发自动保存
        }
    }
}
