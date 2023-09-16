<template>
	<view class="indexs">
		<view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image></view>
					<view class="index_wenben">{{ $t('page_my_jifen.my_scores') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="mys_jifen">
				<view class="mys_jifen_title">
					<image :src="imgUrl + '/dzx_img143.png'"></image>
					<view class="mys_jifen_txt">
						<view class="mys_jifen_t1">{{ $t('page_my_jifen.current_points') }}</view>
						<view class="mys_jifen_t2">800</view>
					</view>
				</view>
				<view class="mys_jifen_center">
					<view class="index_swiper">
						<!--Tab布局-->
						<view class="index_title">
							<block v-for="(item, index) in malllist" :key="index">
								<view :data-id="index" :class="'mall_dis ' + (currentIndex == index ? 'mall_on' : '')" @tap="getcurrentid">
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
											<view class="mys_jifen_centers">
												<!-- <view class="mys_jifen_list">
                        <view class="mys_jifen_cont">
                          <view class="mys_jifen_cont_l">
                            <view class="mys_jifen_cont_t1">商城购物</view>
                            <view class="mys_jifen_cont_t2">2021.05.29 09.28:54</view>
                          </view>
                          <view class="mys_jifen_cont_r">+1</view>
                        </view>
                        <view class="mys_jifen_cont">
                          <view class="mys_jifen_cont_l">
                            <view class="mys_jifen_cont_t1">商城购物</view>
                            <view class="mys_jifen_cont_t2">2021.05.29 09.28:54</view>
                          </view>
                          <view class="mys_jifen_cont_r">+1</view>
                        </view>
                        <view class="mys_jifen_cont">
                          <view class="mys_jifen_cont_l">
                            <view class="mys_jifen_cont_t1">商城购物</view>
                            <view class="mys_jifen_cont_t2">2021.05.29 09.28:54</view>
                          </view>
                          <view class="mys_jifen_cont_r">+1</view>
                        </view>
                        <view class="mys_jifen_cont">
                          <view class="mys_jifen_cont_l">
                            <view class="mys_jifen_cont_t1">商城购物</view>
                            <view class="mys_jifen_cont_t2">2021.05.29 09.28:54</view>
                          </view>
                          <view class="mys_jifen_cont_r">+1</view>
                        </view>
                        <view class="mys_jifen_cont">
                          <view class="mys_jifen_cont_l">
                            <view class="mys_jifen_cont_t1">商城购物</view>
                            <view class="mys_jifen_cont_t2">2021.05.29 09.28:54</view>
                          </view>
                          <view class="mys_jifen_cont_r" style="color:#333333;">-1</view>
                        </view>

                      </view> -->
												<view class="mys_jifen_centers_title">
													<image :src="imgUrl + '/dzx_img144.png'"></image>
													<text>{{ $t('page_my_jifen.currently_no_points') }}</text>
												</view>
											</view>
										</view>
									</swiper-item>
								</block>
							</swiper>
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
					name: '全部积分'
				},
				{
					id: 2,
					name: '获取积分'
				},
				{
					id: 3,
					name: '使用积分'
				}
			],
			height: 0,
			heights: 0,
			currentIndex: 0,
			left: 16,
			false: false,
			width: 0
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ onLoad() {
		var that = this;
		that.swiperhegiht(that.currentIndex);
		that.changeline();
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
		//swiper切换时会调用
		pagechange: function(e) {
			var that = this;
			that.currentIndex = e.detail.current
			that.swiperhegiht(e.detail.current);
			that.changeline();
		},

		//swiper单击事件
		getcurrentid(e) {
			this.currentIndex = e.currentTarget.dataset.id
		},

		//swiper选项卡的高度
		swiperhegiht(es) {
			var that = this;
			var query = uni.createSelectorQuery();
			query.selectAll('.index_list_heji' + es).boundingClientRect();
			query.exec(res => {
				var listHeight = res[0][0].height;
				that.height = listHeight + 'px'
				that.heights = res[0]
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
					that.left = res[0].left
					that.width = res[0].width
				} else {
					that.left = 0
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
@import './my_jifen.css';
</style>
