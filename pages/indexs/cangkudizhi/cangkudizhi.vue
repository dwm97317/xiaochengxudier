<template>
	<view class="indexs">
		<view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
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
						<image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image>
					</view>
					<view class="index_wenben">{{
            $t("page_cangkudizhi.warehouse_address")
          }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="cangkudizhi_center">
				<view class="cangkudizhi_item1">
					<view class="cangkudizhi_item1_list">
						<view class="cangkudizhi_item1_cont">
							<view class="cangkudizhi_item1_t1">{{
                $t("page_cangkudizhi.recipient")
              }}</view>
							<view class="cangkudizhi_item1_t2">{{
                cangkudetails.linkman
              }}</view>
							<view class="cangkudizhi_item1_t3" @tap="fuzhi" :data-name="cangkudetails.linkman">
								{{ $t("page_cangkudizhi.copy") }}
							</view>
						</view>
						<view class="cangkudizhi_item1_cont">
							<view class="cangkudizhi_item1_t1">{{
                $t("page_cangkudizhi.phone_number")
              }}</view>
							<view class="cangkudizhi_item1_t2">{{
                cangkudetails.phone
              }}</view>
							<view class="cangkudizhi_item1_t3" @tap="fuzhi" :data-name="cangkudetails.phone">
								{{ $t("page_cangkudizhi.copy") }}
							</view>
						</view>
						<view class="cangkudizhi_item1_cont">
							<view class="cangkudizhi_item1_t1">{{
                $t("page_cangkudizhi.pecipient_address")
              }}</view>
							<view class="cangkudizhi_item1_t2">
								{{ cangkudetails.region.province }}{{ cangkudetails.region.city
                }}{{ cangkudetails.region.region }}{{ cangkudetails.address }}
							</view>
							<view class="cangkudizhi_item1_t3" @tap="fuzhi" :data-name="
                  cangkudetails.region.province +
                  cangkudetails.region.city +
                  cangkudetails.region.region +
                  cangkudetails.address
                ">
								{{ $t("page_cangkudizhi.copy") }}
							</view>
						</view>
						<view class="cangkudizhi_item1_cont">
							<view class="cangkudizhi_item1_t1">{{
                $t("page_cangkudizhi.post_code")
              }}</view>
							<view class="cangkudizhi_item1_t2">{{ cangkudetails.post }}</view>
							<view class="cangkudizhi_item1_t3" @tap="fuzhi" :data-name="cangkudetails.post">
								{{ $t("page_cangkudizhi.copy") }}
							</view>
						</view>
					</view>
					<view class="cangkudizhi_item1_btn" @tap="fuzhi" :data-name="wenben">
						{{ $t("page_cangkudizhi.one_click_copy") }}
					</view>
				</view>
				<view class="cangkudizhi_item2">
					<view class="cangkudizhi_item2_title">
						<image :src="imgUrl + '/dzx_img30.png'"></image>
						<text>{{ $t("page_cangkudizhi.operation_guide") }}</text>
					</view>
					<view class="cangkudizhi_item2_list">
						<view class="cangkudizhi_item2_cont">
							<view class="cangkudizhi_item2_t1">{{
                $t("page_cangkudizhi.step_one")
              }}</view>
							<view class="cangkudizhi_item2_t2">{{
                $t("page_cangkudizhi.step_one_text")
              }}</view>
						</view>
						<view class="cangkudizhi_item2_cont">
							<view class="cangkudizhi_item2_t1">{{
                $t("page_cangkudizhi.step_two")
              }}</view>
							<view class="cangkudizhi_item2_t2">{{
                $t("page_cangkudizhi.step_two_text")
              }}</view>
						</view>
						<view class="cangkudizhi_item2_cont">
							<view class="cangkudizhi_item2_t1">{{
                $t("page_cangkudizhi.step_three")
              }}</view>
							<view class="cangkudizhi_item2_t2">{{
                $t("page_cangkudizhi.step_three_text")
              }}</view>
						</view>
						<view class="cangkudizhi_item2_cont">
							<view class="cangkudizhi_item2_t1">{{
                $t("page_cangkudizhi.step_four")
              }}</view>
							<view class="cangkudizhi_item2_t2">{{
                $t("page_cangkudizhi.step_four_text")
              }}</view>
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

	let request = require("../../../utils/require");

	export default {
		data() {
			return {
				navH: app.globalData.navHeight,
				gaodu: app.globalData.height,
				gaodutops: app.globalData.top,
				imgUrl: app.globalData.imgUrl,

				cangkudetails: {
					shop_name: "",
					phone: "",
					linkman: "",
					region: {
						province: "",
						city: "",
						region: "",
					},

					address: "",
					post: "",
				},

				wenben: "",
				optionsid: "",
			};
		},
		/**
		 * 生命周期函数--监听页面加载
		 */
		onLoad(options) {
			var that = this;
			that.optionsid = options.id
			that.cangkuxq();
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
			//复制
			fuzhi: function(e) {
				var that = this;
				uni.setClipboardData({
					data: e.currentTarget.dataset.name,
					success: function(res) {
						uni.getClipboardData({
							success: function(res) {
								uni.showToast({
									title: "复制成功",
								});
							},
						});
					},
				});
			},

			cangkuxq() {
				var that = this;
				var data = {
					id: that.optionsid,
					token: uni.getStorageSync("token"),
				};
				request
					.get(
						`index.php?s=/api/page/storageDetails&wxapp_id=` +
						uni.getStorageSync("web_id"),
						data
					)
					.then((res) => {
						if (res.data.code == 1) {
							var items =
								"收件人：" +
								res.data.data.linkman +
								",手机号码：" +
								res.data.data.phone +
								",收件地址：" +
								res.data.data.region.province +
								res.data.data.region.city +
								res.data.data.region.region +
								res.data.data.address +
								",邮编：" +
								res.data.data.post;
								that.cangkudetails = res.data.data
								that.wenben = items
							console.log(res.data, "re?????");
						}
					});
			},

			jumpzuo() {
				uni.navigateBack();
			},
		},
	};
</script>
<style>
	@import "./cangkudizhi.css";
</style>