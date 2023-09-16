const app = getApp();
/**
 * 拼团拼邮扩展类
 */

module.exports = {
    /**
     * 获取拼团设置
	 * 功能暂未实现,待定接口
     */
    getSetting(callback) {
        app.globalData._get('sharing.setting/getAll', {}, function (result) {
            callback(result.data.setting);
        });
    }
};
