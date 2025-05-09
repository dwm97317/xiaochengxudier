<template>
	<view class="indexs">
		<view class="header header_lan" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img22.png'" mode="widthFix"></image></view>
					<view class="index_wenben baise">{{ $t('page_my_zhanghu.account_details') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;'">
			<view class="my_zhanghu_center">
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
													<view class="my_zhanghu_center_cont_t1" v-if="item.sence_type == 1">{{ $t('page_my_zhanghu.account_recharge') }}</view>
													<view class="my_zhanghu_center_cont_t1" v-if="item.sence_type == 2">{{ $t('page_my_zhanghu.account_spending') }}</view>
													<view class="my_zhanghu_center_cont_t1" v-if="item.sence_type == 3">{{ $t('page_my_zhanghu.account_withdrawal') }}</view>
													<view class="my_zhanghu_center_cont_t2">{{ item.create_time }}</view>
												</view>

												<view class="my_zhanghu_center_cont_r" v-if="item.sence_type != 1">-{{ item.money }}</view>

												<view class="my_zhanghu_center_cont_r" v-else style="color: #006efe">+{{ item.money }}</view>
											</view>
										</view>

										<view class="my_zhanghu_center_kong" v-else>
											<image :src="imgUrl + '/dzx_img134.png'"></image>
											<text>{{ $t('page_my_zhanghu.currently_no_bill') }}</text>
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
			malllist: [
				{
					id: 1,
					name: '全部',
					type: 0
				},
				{
					id: 2,
					name: '充值明细',
					type: 1
				},
				{
					id: 3,
					name: '支出明细',
					type: 2
				},
				{
					id: 4,
					name: '提现明细',
					type: 3
				}
			],
			height: 0,
			heights: 0,
			currentIndex: 0,
			left: 16,
			false: false,
			width: 0,
			//分页
			page: 1,
			ispage: true,
			arrlist: [],
			type: 0,
			rtype: 1,
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ 
	onLoad(options) {
		var that = this;
		that.rtype= options.rtype ? options.rtype : 1
		that.zhanghulist(that.type);
	},
	onShow() {
		var that = this;
		setTimeout(() => {
			that.changeline();
		}, 100);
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
		if (this.ispage) {
			this.page= this.page + 1
			this.zhanghulist(this.type);
		}
	},
	/**
	 * 用户点击右上角分享
	 */
	onShareAppMessage: function() {},
	methods: {
		//swiper切换时会调用
		pagechange: function(e) {
			var that = this;
			that.currentIndex= e.detail.current
			that.page=1
			that.ispage= true
			that.arrlist= []
			that.type= that.malllist[e.detail.current].type
			that.zhanghulist(that.type);
			that.changeline();
		},

		//swiper单击事件
		getcurrentid(e) {
			this.currentIndex= e.currentTarget.dataset.id
		},

		//swiper选项卡的高度
		swiperhegiht(es) {
			var that = this;
			var query = uni.createSelectorQuery();
			query.selectAll('.index_list_heji' + es).boundingClientRect();
			query.exec(res => {
				var listHeight = res[0][0].height;
				that.height= listHeight + 'px'
				that.heights= res[0]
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
					that.left= res[0].left
					that.width= res[0].width
				} else {
					that.left= 0
				}
			});
		},

		jumpzuo() {
			if (this.rtype == 10) {
			  uni.navigateTo({
			    url: "/pages/index/index",
			  });
			}
			uni.navigateBack();
		},

		//我的余额
		zhanghulist(e) {
			var that = this;
			var data = {
				token: uni.getStorageSync('token'),
				page: that.page,
				status: e
			};
			request.post(`index.php?s=/api/balance.log/lists&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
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
		}
	}
};
</script>
<style>
@import './my_zhanghu.css';
</style>
