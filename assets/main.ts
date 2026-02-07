import { _decorator, Button, Component, Label, Node } from "cc";
import DataManager from "./RunTime/DataManager";
import EventManager from "db://assets/RunTime/EventManager";
import { EVENT_ENUM } from "db://assets/Enums";
const { ccclass, property } = _decorator;

@ccclass("main")
export class main extends Component {
    public isEnd: boolean = false;

    private elapsedTime: number = 0; // 已过去的时间（秒）

    @property(Label)
    errorLabel: Label | null = null; // 错误信息显示标签

    @property(Node)
    errorPanel: Node | null = null; // 错误提示面板

    @property(Button)
    retryButton: Button | null = null; // 重试按钮

    start() {
        EventManager.Instance.on(EVENT_ENUM.GAME_OVER, this.safeCallWeChatAPI);
    }

    update(deltaTime: number) {
        if (this.isEnd) {
            return;
        }

        this.elapsedTime += deltaTime;

        if (this.elapsedTime >= 30) {
            this.isEnd = true;
            /*wx.notifyMiniProgramPlayableStatus({
                isEnd: true
            })*/
            this.safeCallWeChatAPI();
        }
    }

    /**
     * 安全调用微信API（带错误处理）
     */
    private safeCallWeChatAPI() {
        // 1. 检查是否在微信环境中
        if (typeof wx === "undefined") {
            this.showError("当前不在微信环境中，无法调用微信API");
            return;
        }

        // 2. 检查API是否存在
        if (typeof wx.notifyMiniProgramPlayableStatus !== "function") {
            this.showError("微信API不可用，请更新微信版本");
            return;
        }

        try {
            // 3. 尝试调用API
            wx.notifyMiniProgramPlayableStatus({
                isEnd: true,
                success: () => {
                    console.log("微信API调用成功");
                    this.hideError();
                },
                fail: (err) => {
                    console.error("微信API调用失败:", err);
                    this.showError(`API调用失败: ${err.errMsg || "未知错误"}`);
                },
            });
        } catch (error) {
            // 4. 捕获同步错误
            console.error("调用微信API时发生异常:", error);
            this.showError(`发生异常: ${error.message || "未知错误"}`);
        }
    }

    /**
     * 显示错误信息
     * @param message 错误信息
     */
    private showError(message: string) {
        console.error(message);

        if (this.errorLabel) {
            this.errorLabel.string = message;
        }

        if (this.errorPanel) {
            this.errorPanel.active = true;
        }
    }

    /**
     * 隐藏错误面板
     */
    private hideError() {
        if (this.errorPanel) {
            this.errorPanel.active = false;
        }
    }

    /**
     * 重试调用微信API
     */
    private retryWeChatAPI() {
        this.hideError();
        this.safeCallWeChatAPI();
    }
}
