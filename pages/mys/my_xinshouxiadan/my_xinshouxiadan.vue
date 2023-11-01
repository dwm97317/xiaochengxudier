<template>
	<view class="indexs">
		<view class="header header_lan" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="
          'height:' +
          gaodu +
          'px;line-height:' +
          gaodu +
          'px;top:' +
          gaodutops +
          'px;'
        ">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo">
						<image :src="imgUrl + '/dzx_img22.png'" mode="widthFix"></image>
					</view>
					<view class="index_wenben baise">{{
            $t("page_my_xinshouxiadan.Novice_order_process")
          }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="my_xinshouxiadan_center">
				<view class="my_xinshouxiadan_list">
					<view class="my_xinshouxiadan_cont">
						<view class="my_xinshouxiadan_title">
							<image :src="imgUrl + '/dzx_img168.png'"></image>
							<text>{{ $t("page_my_xinshouxiadan.first_text") }}</text>
						</view>
						<view class="my_xinshouxiadan_txt">{{
              $t("page_my_xinshouxiadan.first_text_c")
            }}</view>
						<view class="my_xinshouxiadan_wenben" v-for="(item, index) in cangkulist">
							<view class="my_xinshouxiadan_wenben_dis">
								<view class="my_xinshouxiadan_wenben_t1">{{
                  item.shop_name
                }}</view>
								<view class="my_xinshouxiadan_wenben_t2" :data-id="index" @tap="fuzhi">
									{{ $t("page_my_xinshouxiadan.one_click_copy") }}
								</view>
							</view>
							<view class="my_xinshouxiadan_wenben_t3">{{ item.linkman }}</view>
							<view class="my_xinshouxiadan_wenben_t3">{{ item.phone }}</view>
							<view class="my_xinshouxiadan_wenben_t3" style="margin-top: 14rpx">
								{{ item.region.province }}{{ item.region.city
                }}{{ item.region.region }}{{ item.address }}
							</view>
						</view>
					</view>
					<view class="my_xinshouxiadan_cont">
						<view class="my_xinshouxiadan_title">
							<image :src="imgUrl + '/dzx_img170.png'"></image>
							<text>{{ $t("page_my_xinshouxiadan.second_text") }}</text>
						</view>
						<view class="my_xinshouxiadan_txt">{{
              $t("page_my_xinshouxiadan.second_text_c")
            }}</view>
						<view class="my_xinshouxiadan_btns" @tap="tiaozhuans">{{
              $t("page_my_xinshouxiadan.Addition_goods")
            }}</view>
					</view>
					<view class="my_xinshouxiadan_cont">
						<view class="my_xinshouxiadan_title">
							<image :src="imgUrl + '/dzx_img170.png'"></image>
							<text>{{ $t("page_my_xinshouxiadan.third_text") }}</text>
						</view>
						<view class="my_xinshouxiadan_txt">{{
              $t("page_my_xinshouxiadan.third_text_c")
            }}</view>
					</view>
					<view class="my_xinshouxiadan_cont">
						<view class="my_xinshouxiadan_title">
							<image :src="imgUrl + '/dzx_img171.png'"></image>
							<text>{{ $t("page_my_xinshouxiadan.four_text") }}</text>
						</view>
						<view class="my_xinshouxiadan_txt">{{
              $t("page_my_xinshouxiadan.four_text_c")
            }}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	// pages/shouye/shouye_zkc/shouye_zkc.js
	const app = getApp();

	let request = require("../../../utils/require");

	export default {
		data() {
			return {
				navH: app.globalData.navHeight,
				gaodu: app.globalData.height,
				gaodutops: app.globalData.top,
				imgUrl: app.globalData.imgUrl,
				cangkulist: [],
				dizhilist: "",
				province: "",
				city: "",
				region: "",
			};
		},
		/**
		 * 生命周期函数--监听页面加载
		 */
		onLoad() {
			var that = this;
		},
		onShow() {
			var that = this;
			that.cangkulistFun();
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
			//跳转包裹预报
			tiaozhuans() {
				uni.navigateTo({
					url: "/pages/indexs/baoguoyg/baoguoyg",
				});
			},

			//复制
			fuzhi: function(e) {
				var that = this;
				var index = e.currentTarget.dataset.id;
				var cangku = that.cangkulist[index];
				console.log(cangku, 553);
				var dizhilist =
					"仓库名：" +
					cangku.shop_name +
					"，仓库员：" +
					cangku.linkman +
					"，电话：" +
					cangku.phone +
					"，地址：" +
					cangku.region.province +
					cangku.region.city +
					cangku.region.region +
					cangku.address;

				uni.setClipboardData({
					data: dizhilist,
					success: function(res) {
						
						uni.getClipboardData({
							success: function(res) {
								console.log(res,9999)
								uni.showToast({
									title: "复制成功",
								});
							},
						});
					},
					fail: function(res) {
						console.log(res,999)
					}
				});
			},

			jumpzuo() {
				uni.navigateBack();
			},

			cangkulistFun() {
				var that = this;
				var data = {
					token: uni.getStorageSync("token"),
				};
				request
					.get(
						`index.php?s=/api/page/storageList&wxapp_id=` +
						uni.getStorageSync("web_id"),
						data
					)
					.then((res) => {
						if (res.data.code == 1) {
							var cangkulist = res.data.data;
							that.cangkulist= res.data.data,
							console.log(res.data, "re?????");
						}
					});
			},
		},
	};
</script>
<style>
	@import "./my_xinshouxiadan.css";
</style>