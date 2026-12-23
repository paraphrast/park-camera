# Park Camera

《惊悚乐园》登录空间的电梯监控画面。这个浏览器绘图组件用 Canvas 生成乘客和轿厢，供片头、回放与镜面演出共用。它不访问设备摄像头，不发送网络请求。

## 浏览器接口

使用经典脚本加载。脚本安装 `window.ParkCameraV1` 后发送 `park-camera-ready` 事件。调用方也可以直接检查已有的全局对象。

```js
const camera = window.ParkCameraV1.create({ artist, wall });
const draw = camera(canvas);
draw(0);
draw(65);
```

`artist` 和 `wall` 由宿主的画笔和墙面绘制模块提供。回放进度以十分之一秒为单位，0 为实时，65 为回看 6.5 秒。返回值是画面中的人数。

## 1.0.0

- [park-camera.3890efadfad28a9c.js](./park-camera.3890efadfad28a9c.js)
- SHA-256 `3890efadfad28a9c0011285a586c2ab74b8f10a66b547ee9726a411f7b2b678f`
- SRI `sha384-VGxlYOvLxFWrEix1fxyOeVIqM0qBSLWN/hrSMfHsI7D1vuinj7+g0yDRK4jt/XHM`

固定提交版本和文件名引用，文件更新时同步更换完整性摘要。
