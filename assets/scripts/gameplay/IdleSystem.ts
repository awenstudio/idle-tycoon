/**
 * IdleSystem - 离线收益系统
 * 处理离线收益计算、广告翻倍
 */

import { _decorator, Component } from 'cc';
import { GameManager } from '../core/GameManager';
const { ccclass, property } = _decorator;

@ccclass('IdleSystem')
export class IdleSystem extends Component {
    private offlineEfficiency: number = 0.5;  // 离线效率 50%
    private maxOfflineHours: number = 8;      // 最大离线时长 8 小时

    /**
     * 计算离线收益
     */
    public calculateOfflineReward(lastTimestamp: number): number {
        const gm = GameManager.instance;
        const now = Date.now();
        const elapsedMs = now - lastTimestamp;
        const elapsedSeconds = Math.min(
            elapsedMs / 1000,
            this.maxOfflineHours * 3600
        );

        const offlineGold = gm.goldPerSecond * elapsedSeconds * this.offlineEfficiency;
        return Math.floor(offlineGold);
    }

    /**
     * 领取离线收益（看广告翻倍）
     */
    public claimOfflineReward倍率: number = 2;

    public claimOfflineReward(baseAmount: number, watchAd: boolean): number {
        const multiplier = watchAd ? this.claimOfflineReward倍率 : 1;
        const finalAmount = baseAmount * multiplier;

        GameManager.instance.gold += finalAmount;
        console.log(`💤 领取离线收益: +${finalAmount} 金币${watchAd ? ' (广告翻倍)' : ''}`);

        return finalAmount;
    }

    /**
     * 显示离线收益面板
     */
    public showOfflinePanel() {
        // TODO: 显示离线收益 UI
        // 包含：基础收益、广告翻倍按钮、领取按钮
        console.log('📱 显示离线收益面板');
    }
}
