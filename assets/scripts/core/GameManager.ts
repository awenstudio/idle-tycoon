/**
 * GameManager - 游戏主管理器
 * 负责游戏生命周期管理、系统初始化、全局状态
 */

import { _decorator, Component, director } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {
    private static _instance: GameManager = null;

    public static get instance(): GameManager {
        return this._instance;
    }

    // 游戏状态
    public gold: number = 0;           // 金币
    public goldPerSecond: number = 0;  // 每秒产出
    public clickPower: number = 1;     // 点击力量
    public level: number = 1;          // 当前等级

    onLoad() {
        if (GameManager._instance) {
            this.node.destroy();
            return;
        }
        GameManager._instance = this;
        director.addPersistRootNode(this.node);

        this.initGame();
    }

    private initGame() {
        console.log('🎮 Idle Tycoon 游戏启动');
        // TODO: 加载存档
        // TODO: 初始化各系统
    }

    /**
     * 点击赚钱
     */
    public onClick() {
        this.gold += this.clickPower;
        console.log(`💰 +${this.clickPower} 金币，当前: ${this.gold}`);
    }

    /**
     * 每帧更新（放置收益）
     */
    update(dt: number) {
        if (this.goldPerSecond > 0) {
            this.gold += this.goldPerSecond * dt;
        }
    }

    /**
     * 保存游戏
     */
    public saveGame() {
        const data = {
            gold: this.gold,
            level: this.level,
            timestamp: Date.now()
        };
        localStorage.setItem('idle_tycoon_save', JSON.stringify(data));
        console.log('💾 游戏已保存');
    }

    /**
     * 加载游戏
     */
    public loadGame() {
        const raw = localStorage.getItem('idle_tycoon_save');
        if (raw) {
            const data = JSON.parse(raw);
            this.gold = data.gold || 0;
            this.level = data.level || 1;

            // 计算离线收益
            const offlineSeconds = (Date.now() - data.timestamp) / 1000;
            const offlineGold = this.goldPerSecond * offlineSeconds * 0.5; // 离线效率 50%
            if (offlineGold > 0) {
                this.gold += offlineGold;
                console.log(`💤 离线收益: +${offlineGold.toFixed(0)} 金币`);
            }
        }
    }
}
