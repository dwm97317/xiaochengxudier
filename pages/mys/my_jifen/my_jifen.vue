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
						<view class="mys_jifen_t2">{{ userInfo.points }}</view>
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
											<view class="my_zhanghu_center_list" v-if="arrlist.length != 0">
												<view class="my_zhanghu_center_cont" v-for="(item, index1) in arrlist" :key="index1">
													<view class="my_zhanghu_center_cont_l">
														<view class="my_zhanghu_center_cont_t1">{{ item.describe }}</view>
														<view class="my_zhanghu_center_cont_t2">{{ item.create_time }}</view>
													</view>
													<view class="my_zhanghu_center_cont_r" v-if="item.type != 1">{{ item.value }}</view>
													<view class="my_zhanghu_center_cont_r" v-else style="color: #006efe">+{{ item.value }}</view>
												</view>
											</view>
											
											<view class="mys_jifen_centers" v-else>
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
			width: 0,
			arrlist:[],
			userInfo:uni.getStorageSync('userInfo')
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
		that.pointlist();
		that.gerenxinxi();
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
		gerenxinxi() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.get(`index.php?s=/api/user/detail&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					that.userInfo = res.data.data.userInfo
				}
			});
		},
		//我的积分
		pointlist(e) {
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				type: that.currentIndex
			};
			request.post(`index.php?s=/api/points.log/lists&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					if (that.page > res.data.data.last_page) {
						that.ispage= false
					} else {
						that.arrlist= that.arrlist.concat(res.data.data.list.data)
					}
					setTimeout(() => {
						that.swiperhegiht(that.currentIndex);
					}, 100);
				}
			});
		},
		
		//swiper切换时会调用
		pagechange: function(e) {
			var that = this;
			that.arrlist= []
			that.currentIndex = e.detail.current
			that.swiperhegiht(e.detail.current);
			that.changeline();
			that.pointlist();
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
