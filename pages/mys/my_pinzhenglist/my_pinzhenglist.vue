<template>
	<view class="indexs">
		<view class="header header_lan" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img22.png'" mode="widthFix"></image></view>
					<view class="index_wenben baise">{{ $t('page_my_pinzhenglist.credential_record') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;padding-bottom: 130rpx;'">
			<view class="my_pinzhenglist_center">
				<view class="index_swiper">
					<!--Tab布局-->
					<view class="index_title">
						<block v-for="(item, index) in malllist" :key="index">
							<view :data-id="index" :data-cur="item.cur" :class="'mall_dis ' + (currentIndex == index ? 'mall_on' : '')" @tap="getcurrentid">
								<view class="mall_t1">{{ item.name }}</view>
							</view>
						</block>
						<view class="mys_xians_po" :style="'width:' + width + 'px;left:' + left + 'px;'"><view class="mys_xians"></view></view>
					</view>
					<!--内容布局-->
					<view class="index_list">
						<swiper class="swiper paid_list_cont" @change="pagechange" :current="currentIndex" :style="'height:' + height + ';'">
							<block v-for="(item, index) in malllist" :key="index">
								<swiper-item>
									<view :class="'index_list_heji' + index">
										<view class="my_pinzhenglist_list">
											<view class="my_pinzhenglist_cont" v-for="(items, index) in clist" :key="index">
												<!-- 		<view class="my_pinzhenglist_cont_title">
													<image :src="imgUrl+'/dzx_img47.png'"></image>
													<text style="color:#00aa00;" v-if="items.cert_status==1">待审核</text>
													<text style="color:#F3304E;" v-if="items.cert_status==2">充值成功</text>
													<text style="color:#F3304E;" v-if="items.cert_status==3">充值失败</text>
												</view> -->
												<view class="my_pinzhenglist_cont_dis">
													<view class="my_pinzhenglist_cont_t1">
														{{ $t('page_my_pinzhenglist.order_number') }}：
														<text>{{ items.cert_order }}</text>
													</view>
												</view>
												<view class="my_pinzhenglist_cont_dis">
													<view class="my_pinzhenglist_cont_t1">
														{{ $t('page_my_pinzhenglist.recharge_amount') }}：
														<text>{{ items.cert_price }}</text>
													</view>
												</view>
												<view class="my_pinzhenglist_cont_dis" v-if="items.cert_bank">
													<view class="my_pinzhenglist_cont_t1">
														{{ $t('page_my_pinzhenglist.recharge_bank') }}：
														<text>{{ items.cert_bank }}</text>
													</view>
												</view>

												<view class="my_pinzhenglist_cont_dis">
													<view class="my_pinzhenglist_cont_t1">
														{{ $t('page_my_pinzhenglist.recharge_date') }}：
														<text>{{ items.cert_date }}</text>
													</view>
												</view>
											</view>
										</view>
										<view class="my_pinzhenglist_kong"></view>
									</view>
								</swiper-item>
							</block>
						</swiper>
					</view>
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
			malllist: [
				{
					id: 1,
					cur: 1,
					name: '待审核'
				},
				{
					id: 2,
					cur: 2,
					name: '充值成功'
				},
				{
					id: 3,
					cur: 3,
					name: '充值失败'
				}
			],
			clist: [],
			height: 0,
			heights: 0,
			currentIndex: 0,
			left: 16,
			cur: 1,
			false: false,
			width: 0
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */
	onLoad() {
		var that = this;
		that.swiperhegiht(that.currentIndex);
		that.changeline();
	},
	onShow() {
		var that = this;
		that.getCertificateList();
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
		//swiper切换时会调用
		pagechange: function(e) {
			var that = this;
			that.currentIndex = e.detail.current
			that.swiperhegiht(e.detail.current);
			that.changeline();
		},

		//swiper单击事件
		getcurrentid(e) {
			this.clist = []
			this.currentIndex = e.currentTarget.dataset.id
			this.cur = e.currentTarget.dataset.cur
			this.getCertificateList();
		},

		//swiper选项卡的高度
		swiperhegiht(es) {
			var that = this;
			var query = uni.createSelectorQuery();
			console.log(es, 9999);
			query.selectAll('.index_list_heji' + es).boundingClientRect();
			query.exec(res => {
				var listHeight = res[0][0].height;
				that.height = listHeight + 'px'
				that.heights = res[0]
				console.log(that.height, 55555);
			});
		},
		//下标线左右滑动效果
		changeline: function(e) {
			const query = uni.createSelectorQuery();
			var that = this;
			console.log(e);
			query.select('.mall_on').boundingClientRect();
			query.exec(function(res) {
				console.log(res, '????');
				if (res[0] != null) {
					that.left = res[0].left,
					that.width = res[0].width
				} else {
					that.left = 0
				}
			});
		},
		jumpzuo() {
			uni.navigateBack();
		},
		getCertificateList() {
			var that = this;
			var url = 'index.php?s=/api/user/certificateLog';
			var data = {
				token: uni.getStorageSync('token')
			};
			if (this.cur) {
				data.cur = this.cur;
			}
			request.post(url + `&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				console.log(res.data.data.data.list.data, 77888);
				if (res.data.code == 1) {
					if (that.page > res.data.data.data.last_page) {
						that.ispage = false
					} else {
						that.clist = that.clist.concat(res.data.data.data.list.data)
						setTimeout(() => {
							that.swiperhegiht(that.currentIndex);
						}, 300);
					}
				}
			});
		}
	}
};
</script>
<style>
@import './my_pinzhenglist.css';
</style>
