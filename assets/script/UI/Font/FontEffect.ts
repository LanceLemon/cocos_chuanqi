import { _decorator, Component, Label, Node } from "cc";
const { ccclass, property } = _decorator;

@ccclass("FontEffect")
export class FontEffect extends Component {
    _label: Label = null!;

    @property({ type: Number })
    typingSpeed: number = 0.1; // 每个字符的间隔时间（秒）

    private originalText: string = "皇城PK,\n胜者为王";
    private currentText: string = "";
    private isTyping: boolean = false;
    private typingIndex: number = 0;
    private typingCallback: Function | null = null;

    start() {
        this._label = this.getComponent(Label);
        if (this._label) {
            this.originalText = this._label.string;
            this._label.string = "";
        }

        this.startTypingEffect();
    }

    // 开始打字机效果
    startTypingEffect(callback?: Function) {
        if (!this._label) return;

        // this.originalText = this._label.string;
        console.log("originalText:", this.originalText);
        this._label.string = "";
        this.currentText = "";
        this.typingIndex = 0;
        this.isTyping = true;
        this.typingCallback = callback || null;
    }

    // 立即完成打字效果
    completeTyping() {
        if (!this._label) return;

        this._label.string = this.originalText;
        this.isTyping = false;
        if (this.typingCallback) {
            this.typingCallback();
            this.typingCallback = null;
        }
    }

    update(deltaTime: number) {
        if (!this.isTyping || !this._label) return;

        // 累加时间直到达到打字间隔
        this.typingIndex += deltaTime;

        if (this.typingIndex >= this.typingSpeed) {
            this.typingIndex = 0; // 重置计时器

            // 添加下一个字符
            if (this.currentText.length < this.originalText.length) {
                this.currentText += this.originalText.charAt(
                    this.currentText.length
                );
                this._label.string = this.currentText;
            } else {
                // 打字完成
                this.isTyping = false;
                if (this.typingCallback) {
                    this.typingCallback();
                    this.typingCallback = null;
                }
            }
        }
    }
}
