<template>
	<view class="indexs">
		<view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image></view>
					<view class="index_wenben">{{ $t('common.发布分享') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="my_dingdan_qpl">
				<view class="my_dingdan_qpl_item1">{{ $t('common.发布您对本次盲盒产品的分享') }}</view>
				<view class="my_dingdan_qpl_item4">
					<textarea :placeholder="$t('common.您的建议')" @input="beizhuFun" name="" id="" cols="30" rows="10"></textarea>
					<view class="my_dingdan_qpl_item4_list">
						<view class="my_dingdan_qpl_item4_cont" v-for="(item, index) in imgpath" :key="index">
							<image :src="item.file_path" mode="aspectFill"></image>
							<view class="my_dingdan_qpl_item4_cont_img">
								<image :src="imgUrl + '/dzx_img58.png'" @tap="sahnchu" :data-index="index"></image>
							</view>
						</view>
						<view class="my_dingdan_qpl_item4_cont2" @tap="chooseImageTaps"><image :src="imgUrl + '/dzx_img59.png'"></image></view>
					</view>
				</view>
			</view>
			<view class="my_dingdan_qpl_item5">
				<view class="my_dingdan_qpl_item5_btns">
					<view class="my_dingdan_qpl_item5_btn" @tap="tijiao">{{ $t('common.提交') }}</view>
				</view>
			</view>
		</view>
	</view>
</template>
<script>
const app = getApp();

let request = require('../../../utils/require');

export default {
	data() {
		return {
			navH: app.globalData.navHeight,
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,
			beizhu: '',
			//备注
			imgpath: [],
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ 
	onLoad(options) {
		var that = this;
	},
	onShow() {
		var that = this;
	},
	/**
	 * 生命周期函数--监听页面初次渲染完成
	 */
	onReady: function() {},
	/**
	 * 生命周期函数--监听页面隐藏
	 */
	onHide: function() {},
	/**
	 * 生命周期函数--监听页面卸载
	 */
	onUnload: function() {},
	/**
	 * 页面相关事件处理函数--监听用户下拉动作
	 */
	onPullDownRefresh: function() {},
	/**
	 * 页面上拉触底事件的处理函数
	 */
	onReachBottom: function() {},
	/**
	 * 用户点击右上角分享
	 */
	onShareAppMessage: function() {},
	methods: {
		tijiao() {
			var that = this;
			var tupian = [];
			for (var i = 0; i < that.imgpath.length; i++) {
				tupian.push(that.imgpath[i].file_id);
			}
			var data = {
				content: that.beizhu,
				//备注信息
				uploaded: tupian,
				//星级数组
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/blindbox/createblindboxwall&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					uni.showToast({
						title: res.data.data
					});
					setTimeout(() => {
						uni.navigateBack({
							delta: 0
						});
					}, 1000);
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		},

		//备注
		beizhuFun(e) {
			console.log(e, 'e？？？？');
			this.beizhu = e.detail.value
		},
		//移除图片
		sahnchu(e) {
			var that = this;
			console.log(that.imgpath, 'e????????');
			var imgs = that.imgpath;
			imgs.splice(e.currentTarget.dataset.index, 1);
			console.log(imgs, 'imgs');
			that.imgpath = imgs
		},

		//上传图片
		//添加上传图片
		chooseImageTaps(e) {
			var that = this;
			uni.showActionSheet({
				itemList: ['从相册中选择', '拍照'],
				itemColor: '#00000',
				success: function(res) {
					if (!res.cancel) {
						if (res.tapIndex == 0) {
							that.chooseWxImage('album');
						} else {
							if (res.tapIndex == 1) {
								that.chooseWxImage('camera');
							}
						}
					}
				}
			});
		},

		// 图片本地路径
		chooseWxImage: function(type) {
			var that = this;
			var imgsPaths = that.imgs;
			uni.chooseImage({
				sizeType: ['original', 'compressed'],
				sourceType: [type],
				success: function(res) {
					console.log(res.tempFilePaths[0]);
					that.upImgs(res.tempFilePaths[0], 0); //调用上传方法
				}
			});
		},

		//上传服务器
		upImgs: function(imgurl, index) {
			var that = this;
			console.log(imgurl, 'imgurl');
			uni.uploadFile({
				url: app.globalData.url + 'index.php?s=/api/upload/image&wxapp_id=' + uni.getStorageSync('web_id') + '&token=' + uni.getStorageSync('token'),
				//
				filePath: imgurl,
				name: 'iFile',
				header: {
					'content-type': 'multipart/form-data'
				},
				formData: null,
				success: function(res) {
					console.log(JSON.parse(res.data), 'res');
					var datas = JSON.parse(res.data);
					console.log(datas, 'datas');

					if (datas.code == 1) {
						uni.showToast({
							title: '上传成功'
						});
						that.imgpath = that.imgpath.concat(datas.data)
					} else {
						uni.showToast({
							title: '上传失败',
							icon: 'none'
						});
					}
				}
			});
		},
		jumpzuo() {
			uni.navigateBack();
		}
	}
};
</script>
<style>
@import './blindboxshare.css';
</style>
