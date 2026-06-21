/**
 * ClickSystem - 点击系统
 * 处理玩家点击交互、连击、暴击
 */

import { _decorator, Component, Node, Label } from 'cc';
import { GameManager } from '../core/GameManager';
const { ccclass, property } = _decorator;

@ccclass('ClickSystem')
export class ClickSystem extends Component {
    @property(Node)
    clickButton: Node = null;

    @property(Label)
    goldLabel: Label = null;

    private comboCount: number = 0;      // 连击计数
    private comboTimer: number = 0;      // 连击计时
    private critChance: number = 0.05;   // 暴击概率 5%

    onLoad() {
        this.clickButton.on(Node.EventType.TOUCH_END, this.handleClick, this);
    }

    private handleClick() {
        const gm = GameManager.instance;

        // 连击系统
        this.comboCount++;
        this.comboTimer = 2.0; // 2秒内继续点击维持连击

        // 连击加成: 每10次连击 +50% 收益
        const comboMultiplier = 1 + Math.floor(this.comboCount / 10) * 0.5;

        // 暴击判定
        const isCrit = Math.random() < this.critChance;
        const critMultiplier = isCrit ? 5 : 1;

        // 计算收益
        const baseGold = gm.clickPower;
        const finalGold = Math.floor(baseGold * comboMultiplier * critMultiplier);
        gm.gold += finalGold;

        // UI 反馈
        this.showFloatingText(finalGold, isCrit);

        console.log(`点击: +${finalGold} 金币${isCrit ? ' 🔥暴击!' : ''} (连击: ${this.comboCount})`);
    }

    private showFloatingText(amount: number, isCrit: boolean) {
        // TODO: 显示浮动数字动画
    }

    update(dt: number) {
        // 连击衰减
        if (this.comboTimer > 0) {
            this.comboTimer -= dt;
            if (this.comboTimer <= 0) {
                this.comboCount = 0;
            }
        }
    }
}
