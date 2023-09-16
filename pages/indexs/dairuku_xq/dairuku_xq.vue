<template>
	<view class="indexs">
		<view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image></view>
					<view class="index_wenben">{{ $t('page_dairuku_xq.package_details') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="dairuku_xgxx">
				<view class="dairuku_xgxx_item1">
					<view class="dairuku_xgxx_item1_title">{{ $t('page_dairuku_xq.package_information') }}</view>
					<view class="dairuku_xgxx_item1_list">
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img26.png'"></image>
								<text>{{ $t('page_dairuku_xq.courier_name') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ arrlist.express_name }}</text>
							</view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img27.png'"></image>
								<text>{{ $t('page_dairuku_xq.parcel_no') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ arrlist.express_num }}</text>
								<view class="cangkudizhi_item1_t3" @tap="fuzhi" :data-name="arrlist.express_num">{{ $t('page_dairuku_xq.copy_tracking_number') }}</view>
							</view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img23.png'"></image>
								<text>{{ $t('page_dairuku_xq.sending_country') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ arrlist.country && arrlist.country.title }}</text>
							</view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img24.png'"></image>
								<text>{{ $t('page_dairuku_xq.consolidation_warehouse') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ arrlist.storage.shop_name }}</text>
							</view>
						</view>
					</view>
				</view>

				<view class="dairuku_xgxx_item1">
					<view class="dairuku_xgxx_item1_title">{{ $t('page_dairuku_xq.goods_info') }}</view>
					<view class="dairuku_xgxx_item1_list">
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img28.png'"></image>
								<text>{{ $t('page_dairuku_xq.commodity_category') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ arrlist.shop }}</text>
							</view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img29.png'"></image>
								<text>{{ $t('page_dairuku_xq.commodity_value') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ price_mode.unit }}{{ arrlist.price }}</text>
							</view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img30.png'"></image>
								<text>{{ $t('page_dairuku_xq.commodity_remarks') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ arrlist.remark }}</text>
							</view>
						</view>
						<view class="dairuku_xgxx_item1_cont">
							<view class="dairuku_top_l">
								<image :src="imgUrl + '/dzx_img50.png'"></image>
								<text>{{ $t('page_dairuku_xq.parcel_weight') }}</text>
							</view>
							<view class="dairuku_top_r">
								<text>{{ arrlist.weight }}{{ weight_mode.unit }}</text>
							</view>
						</view>
						<view class="cangkuyuan_baoguoliebiao_item3_w1 pcicang">
							<view class="baoguopic dairuku_top_l">
								<image :src="imgUrl + '/dzx_img30.png'"></image>
								<text>{{ $t('page_dairuku_xq.package_image') }}</text>
							</view>
						</view>
						<view class="index_item5_cont_bottom_img" :data-url="arrlist" v-if="arrlist.file_path != ''" @click="previewImage">
							<view
								class="index_item5_cont_bottom_imgs"
								v-for="(items, index1) in arrlist.packageimage"
								:key="index1"
								:data-url="items"
								:data-index="index1"
								@click="getIndex"
							>
								<image :src="items.file_path" mode="aspectFill"></image>
							</view>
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

let request = require('../../../utils/require');

export default {
	data() {
		return {
			navH: app.globalData.navHeight,
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,
			weight_mode: uni.getStorageSync('weight_mode'),
			price_mode: uni.getStorageSync('price_mode'),
			arrlist: {
				express_name: '',
				express_num: '',

				country: {
					title: ''
				},

				storage: {
					shop_name: ''
				},

				shop: '',
				price: '',
				remark: ''
			},
			artimages: [],
			imgindex: 0,
			index1: 0,
			optionsid: '',
			rtype: 1
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ onLoad(options) {
		var that = this;
		that.optionsid = options.id
		that.rtype = options.rtype
		that.dairuku_xq();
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
								title: '复制成功'
							});
						}
					});
				}
			});
		},
		jumpzuo() {
			console.log(this.rtype, 75342);
			if (this.rtype == 10) {
				uni.navigateTo({
					url: '/pages/index/index'
				});
			}
			uni.navigateBack();
		},
		getIndex(e) {
			this.imgindex = e.currentTarget.dataset.index
		},
		previewImage(e) {
			console.log(e, 88888);
			var len = e.currentTarget.dataset.url.packageimage.length;
			console.log(len, 88888);
			var artimages = this.artimages;
			for (var i = 0; i < len; i++) {
				artimages[i] = e.currentTarget.dataset.url.packageimage[i].file_path;
			}
			uni.previewImage({
				current: this.imgindex,
				urls: this.artimages
			});
		},
		dairuku_xq() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				id: that.optionsid,
				method: 'edit'
			};
			request.post(`index.php?s=/api/package/details&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					that.arrlist = res.data.data
					console.log(res, 're??');
				}
			});
		}
	}
};
</script>
<style>
@import './dairuku_xq.css';
</style>
