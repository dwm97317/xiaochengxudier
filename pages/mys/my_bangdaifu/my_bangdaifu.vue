<template>
	<view class="indexs">
		<view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image></view>
					<view class="index_wenben">{{ $t('page_my_bangdaifu.Help_me_pay') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="my_bangdaifu">
				<view class="my_bangdaifu_item1">
					<view class="my_bangdaifu_item1_t1">
						<text>{{ price_mode.unit }}</text>
						500.00
					</view>
					<view class="my_bangdaifu_item1_t2">{{ $t('page_my_bangdaifu.hint') }}</view>
				</view>
				<view class="my_bangdaifu_item2">
					<view class="my_bangdaifu_item2_t1">{{ $t('page_my_bangdaifu.id_s') }}</view>
					<view class="my_bangdaifu_item2_dis">
						<image :src="imgUrl + '/dzx_img94.png'" mode="aspectFill"></image>
						<input type="text" :placeholder="$t('page_my_bangdaifu.placeholder')" />
					</view>
					<view class="my_bangdaifu_item2_btns">{{ $t('page_my_bangdaifu.send') }}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
// pages/shouye/shouye_zkc/shouye_zkc.js
const app = getApp();
export default {
	data() {
		return {
			navH: app.globalData.navHeight,
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			price_mode: uni.getStorageSync('price_mode')
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ onLoad() {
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
		jumpzuo() {
			uni.navigateBack();
		}
	}
};
</script>
<style>
@import './my_bangdaifu.css';
</style>
