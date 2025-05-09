<template>
	<view class="indexs">
		<view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image></view>
					<view class="index_wenben">{{ $t('common.地址管理') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;padding-bottom:130rpx;'">
			<view class="dizhi_center">
				<view class="dizhi_item1">
					<view class="dizhi_item1_list" v-if="arrlist.length != 0">
						<view class="dizhi_item1_cont" @tap="xuanze" :data-id="item.address_id" v-for="(item, index) in arrlist" :key="index">
							<view class="dizhi_item1_cont_t">
								<view class="dizhi_item1_cont_l">
									<view class="dizhi_item1_cont_t1">{{ item.name }} {{ item.phone }}</view>
									<view class="dizhi_item1_cont_t2">
										{{ item.country }}{{ item.province }}{{ item.city }}{{ item.district }}{{ item.detail }} {{ item.door }}
									</view>
								</view>
								<view class="dizhi_item1_cont_r">
									<view class="dizhi_item1_cont_r_btns" @tap.stop.prevent="bianji" :data-id="item.address_id">
										<image :src="imgUrl + '/dzx_img81.png'"></image>
									</view>
								</view>
							</view>

							<view class="dizhi_item1_cont_b">
								<view v-if="address_id != item.address_id" class="dizhi_item1_cont_moren" @tap.stop.prevent="setmoren" :data-id="item.address_id">{{ $t('common.设为默认') }}</view>
								<view v-if="address_id == item.address_id" class="dizhi_item1_cont_moren" >{{ $t('common.默认地址') }}</view>
								<view class="dizhi_item1_cont_shan" @tap.stop.prevent="shanchu" :data-id="item.address_id">{{ $t('common.删除') }}</view>
							</view>
						</view>
					</view>
					<view class="dizhi_item1_kong" v-else>
						<image :src="imgUrl + '/dzx_img80.png'"></image>
						<text>{{ $t('common.暂无寄件地址') }}</text>
					</view>
				</view>
				<view class="dizhi_item2">
					<view class="baoguo_btns">
						<view class="baoguo_btns_posi">
							<view class="baoguo_btn" @tap="goadddizhi">{{ $t('common.新增地址') }}</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
// pages/shouye/shouye_zkc/shouye_zkc.js
const app = getApp();

let request = require('../../../../utils/require');

export default {
	data() {
		return {
			navH: app.globalData.navHeight,
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,
			ischoose: 1,
			arrlist: [],
			type: '',
			address_id: '',
			cate:'s'
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ onLoad(options) {
		var that = this;
		that.type= options.type
		that.cate = options.cate
	},
	onShow() {
		var that = this;
		that.addresslist();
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
		shanchu(e) {
			var that = this;
			uni.showModal({
				title: that.$t('确认删除?'),
				success(res) {
					if (res.confirm) {
						var data = {
							token: uni.getStorageSync('token'),
							address_id: e.currentTarget.dataset.id
						};
						request.post(`index.php?s=/api/address/delete&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
							if (res.data.code == 1) {
								uni.showToast({
									title: res.data.data
								});
								setTimeout(() => {
									that.arrlist = [];
									that.addresslist();
								}, 1000);
							} else {
								uni.showToast({
									title: res.data.msg,
									icon: 'none'
								});
							}
						});
					} else {
						if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				}
			});
		},
		setmoren(e){
			var that = this;
			uni.showModal({
				title: that.$t('是否设置为默认地址?'),
				success(res) {
					if (res.confirm) {
						var data = {
							token: uni.getStorageSync('token'),
							address_id: e.currentTarget.dataset.id
						};
						request.post(`index.php?s=/api/address/setDefault&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
							if (res.data.code == 1) {
								uni.showToast({
									title: res.data.data
								});
								setTimeout(() => {
									that.arrlist = [];
									that.addresslist();
								}, 1000);
							} else {
								uni.showToast({
									title: res.data.msg,
									icon: 'none'
								});
							}
						});
					} else {
						if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				}
			});
		},
		addresslist() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
				
			};
			request.post(`index.php?s=/api/address/getSendAddresslist&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					that.arrlist= res.data.data.list
					that.address_id=res.data.data.default_id
				}
			});
		},

		bianji(e) {
			uni.navigateTo({
				url: '/subPackage/pages/address/add_sendaddress/add_sendaddress?type=1&id=' + e.currentTarget.dataset.id
			});
		},

		goadddizhi() {
			uni.navigateTo({
				url: '/subPackage/pages/address/add_sendaddress/add_sendaddress?type=0'
			});
		},

		jumpzuo() {
			uni.navigateBack();
		},

		xuanze(e) {
			// #ifdef MP-WEIXIN
			if (this.type == 'xuanze') {
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				prevPage.data.address_id = e.currentTarget.dataset.id;
				prevPage.data.ischoose = 1;
				prevPage.data.cate = this.cate;
				uni.navigateBack({
					delta: 1
				});
			}
			// #endif
			// #ifdef H5
			if (this.type == 'xuanze') {
				var pages = getCurrentPages();
				var prevPage = pages[pages.length - 2];
				prevPage.address_id = e.currentTarget.dataset.id;
				prevPage.ischoose = 1;
				prevPage.cate = this.cate;
				uni.navigateBack({
					delta: 1
				});
			}
			// #endif
		}
	}
};
</script>
<style>
@import './sendaddress.css';
</style>
