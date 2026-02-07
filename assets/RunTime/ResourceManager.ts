import Singleton from "../Base/Singleton";
import {
    _decorator,
    Component,
    Node,
    sp,
    Sprite,
    resources,
    SpriteFrame,
    UITransform,
    Layers,
    AnimationClip,
    Prefab,
    AudioClip,
    SpriteAtlas,
} from "cc";
const { ccclass, property } = _decorator;
export default class ResourceManager extends Singleton {
    static get Instance() {
        return super.GetInstance<ResourceManager>();
    }

    boardRowCount: number;
    boardColCount: number;

    loadFrameDir(path: string, type: typeof SpriteFrame = SpriteFrame) {
        return new Promise<SpriteFrame[]>((resolve, reject) => {
            resources.loadDir(path, type, (err, res) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(res);
            });
        });
    }
    loadAtlas(path: string, type: typeof SpriteAtlas = SpriteAtlas) {
        return new Promise<SpriteFrame[]>((resolve, reject) => {
            resources.load(path, type, (err, res) => {
                if (err) {
                    reject(err);
                    return;
                }

                let spriteFrames: SpriteFrame[] = [];
                res.getSpriteFrames().forEach((spriteFrame) => {
                    spriteFrames.push(spriteFrame);
                });
                resolve(spriteFrames);
            });
        });
    }
    loadAnimation(path: string, type: typeof AnimationClip = AnimationClip) {
        return new Promise<AnimationClip>((resolve, reject) => {
            resources.load(path, type, (err, res) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(res);
            });
        });
    }
    loadAudio(path: string, type: typeof AudioClip = AudioClip) {
        return new Promise<AudioClip>((resolve, reject) => {
            resources.load(path, type, (err, res) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(res);
            });
        });
    }
    loadPrefab(path: string, type: typeof Prefab = Prefab) {
        return new Promise<Prefab>((resolve, reject) => {
            resources.load(path, type, (err, res) => {
                if (err) {
                    reject(err);
                    return;
                }
                resolve(res);
            });
        });
    }
}
