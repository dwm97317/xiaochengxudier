<template>
	<view class="indexs" :style="'background:url('+imgUrl + '/bg_manghe.png);background-size: 100% 200%;'">
		<view class="header" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img22.png'" mode="widthFix"></image></view>
					<view class="index_wenben baise">{{ $t('common.分享墙') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="hotpinlun_center">
				<view class="hotpinlun_list" v-if="arrlist.length>0">
					<view class="hotpinlun_cont" v-for="(item, index) in arrlist" :key="index">
						<view class="hotpinlun_cont_t">
							<view class="hotpinlun_cont_l">
								<image :src="item.user.avatarUrl" mode="aspectFill"></image>
								<view class="hotpinlun_cont_dis">
									<view class="hotpinlun_cont_t1">{{ item.user.nickName }}</view>
									<view class="hotpinlun_cont_t2">{{ $t('common.包裹单号') }}：{{ item.package?item.package.express_num:'' }}</view>
								</view>
							</view>
							<view class="hotpinlun_cont_r">
								<view class="hotpinlun_cont_t3">{{ item.create_time }}</view>
								<view class="hotpinlun_cont_rxing">
									<block v-for="(items, index1) in star" :key="index1" v-if="index1 < item.score.all"><image :src="imgUrl + '/dzx_img21.png'"></image></block>
								</view>
							</view>
						</view>

						<view class="hotpinlun_cont_b">
							<view class="hotpinlun_cont_b1">{{ item.content }}</view>
							<view class="hotpinlun_cont_blist" @click="previewImage" :data-url="item">
								<view class="hotpinlun_cont_bcont" v-for="(item, index1) in item.image" :key="index1" :data-url="item" :data-index="index1" @click="getIndex">
									<image :src="item.file_path" mode="aspectFill"></image>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view v-else class="hotpinlun_txt">{{ $t('common.暂无更多分享') }}</view>
			</view>
		</view>
		<view class="share-btn">
			<view class="baoguo_btns_posi">
				<view class="share-btn-btn" @tap="goshare">{{ $t('common.发布分享') }}</view>
			</view>
		</view>
	</view>
</template>

<script>
// pages/shouye/shouye_zkc/shouye_zkc.js
const app = getApp();

let request = require('../../../utils/require');

export default {
	data() {
		return {
			navH: app.globalData.navHeight,
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,

			//分页
			page: 1,
			star: [1, 2, 3, 4, 5],
			ispage: true,
			arrlist: [],
			imgindex: 0,
			//0是热门评论，1是查看评论
			type: 0,
			artimages: [],
			optionsid: ''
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
		that.getBlindboxList();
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
	onReachBottom: function() {
	},
	/**
	 * 用户点击右上角分享
	 */
	onShareAppMessage: function() {},
	methods: {
		jumpzuo() {
			uni.navigateBack();
		},
		previewImage(e) {
			var len = e.currentTarget.dataset.url.image.length;
			console.log(e, 888);
			var artimages = this.artimages;
			for (var i = 0; i < len; i++) {
				artimages[i] = e.currentTarget.dataset.url.image[i].file_path;
			}
			uni.previewImage({
				current: this.imgindex,
				urls: this.artimages
			});
		},
		getIndex(e) {
			console.log(e.currentTarget.dataset.index, 8888);
			this.imgindex = e.currentTarget.dataset.index
		},
		goshare(){
			uni.navigateTo({
			  url: '/subPackage/pages/blindboxshare/blindboxshare'
			});
		},
		//热门评论
		getBlindboxList() {
			var that = this;
			var url = 'index.php?s=/api/blindbox/blindboxwall';
			var data = {
				token: uni.getStorageSync('token')
			};
			request.post(url + `&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					if (that.page > res.data.data.last_page) {
						that.ispage = false
					} else {
						that.arrlist = res.data.data.list.data
					}
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		}
	}
};
</script>
<style>
@import './blindboxwall.css';
</style>
