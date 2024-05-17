<template>
    <view class="">
		<view class="header_wi">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image></view>
					<view class="index_wenben">{{ $t('page_detail.category') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
        <!-- 搜索框 -->
        <view class="index-search-box">
            <navigator class="index-search" hover-class="none" openType="navigate" url="../search/index">
                <view class="index-cont-search t-c">
                    <icon class="text-center" :color="searchColor" :size="searchSize" type="search"></icon>
                    <text>{{ searchName }}</text>
                </view>
            </navigator>
        </view>

        <!-- 分类样式：一级分类(大图) 10 -->
        <view class="cate-content" v-if="templet.category_style == 10 && list.length > 0">
            <view class="cate-wrapper cate_style__10">
                <scroll-view :scroll-y="true" :style="'height: ' + (scrollHeight - 10) + 'px; '">
                    <view class="cate-item" v-for="(item, index) in list" :key="index">
                        <navigator hover-class="none" :url="'../category/list?category_id=' + item.category_id">
                            <image mode="widthFix" :src="item.image.file_path"></image>
                        </navigator>
                    </view>
                </scroll-view>
            </view>
        </view>

        <!-- 分类样式：一级分类(小图) 11 -->
        <view class="cate-content" v-else-if="templet.category_style == 11 && list.length > 0">
            <view class="cate-wrapper cate_style__11">
                <scroll-view class="clear" :scroll-y="true" :style="'height: ' + (scrollHeight - 10) + 'px; '">
                    <view class="cate-item" v-for="(item, index) in list" :key="index">
                        <navigator hover-class="none" :url="'../category/list?category_id=' + item.category_id">
                            <image mode="widthFix" :src="item.image.file_path"></image>
                            <text class="f-26">{{ item.name }}</text>
                        </navigator>
                    </view>
                </scroll-view>
            </view>
        </view>

        <!-- 分类样式：二级分类 20 -->
        <view class="cate-content dis-flex" v-else-if="templet.category_style == 20 && list.length > 0">
            <!-- 左侧 一级分类 -->
            <scroll-view class="cate-left f-28" :scroll-y="true" :style="'height: ' + scrollHeight + 'px; '">
                <text
                    @tap="selectNav"
                    :class="'type-nav ' + (curNav == item.category_id ? 'selected' : '')"
                    :data-id="item.category_id"
                    :data-index="index"
                    v-for="(item, index) in list"
                    :key="item.cateLeft"
                >
                    {{ item.name }}
                </text>
            </scroll-view>

            <!-- 右侧 二级分类 -->
            <scroll-view class="cate-right b-f" :scroll-top="scrollTop" :scroll-y="true" :style="'height: ' + scrollHeight + 'px; '">
                <view v-if="list[curIndex]">
                    <view class="cate-right-cont">
                        <view class="cate-two-box">
                            <view class="cate-cont-box">
                                <view class="flex-three" :data-list="index" v-for="(item, index) in list[curIndex].child" :key="item.cit">
                                    <navigator hover-class="none" :url="'../category/list?category_id=' + item.category_id">
                                        <view class="cate-img" :id="item.file_id">
                                            <image :src="item.image.file_path"></image>
                                        </view>
                                        <text>{{ item.name }}</text>
                                    </navigator>
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
            </scroll-view>
        </view>

        <view v-if="!list.length && notcont">
            <view class="yoshop-notcont">
                <text class="iconfont icon-wushuju"></text>
                <text class="cont">亲，暂无商品分类哦</text>
            </view>
        </view>
    </view>
</template>

<script>
const app = getApp();
export default {
    data() {
        return {
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,
            // 搜索框样式
            searchColor: 'rgba(0,0,0,0.4)',

            searchSize: '15',
            searchName: '搜索商品',

            // 列表高度
            scrollHeight: 0,

            // 一级分类：指针
            curNav: true,

            curIndex: 0,

            // 分类列表
            list: [],

            // show
            notcont: false,

            templet: {
                category_style: 0
            },

            scrollTop: 0
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad() {
        let _this = this; // 设置分类列表高度

        _this.setListHeight(); // 获取分类列表

        _this.getCategoryList();
    },
    /**
     * 设置分享内容
     */
    onShareAppMessage() {
        let _this = this;

        return {
            title: _this.templet.share_title,
            path: '/pages/category/index?' + app.globalData.getShareUrlParams()
        };
    },
    methods: {
        /**
         * 设置分类列表高度
         */
        setListHeight() {
            let _this = this;

            uni.getSystemInfo({
                success: function (res) {
                    _this.setData({
                        scrollHeight: res.windowHeight - 47
                    });
                }
            });
        },

        /**
         * 获取分类列表
         */
        getCategoryList() {
            let _this = this;

            app.globalData._get('category/index', {}, (result) => {
                let data = result.data;

                _this.setData({
                    list: data.list,
                    templet: data.templet,
                    curNav: data.list.length > 0 ? data.list[0].category_id : true,
                    notcont: !data.list.length
                });
            });
        },

        /**
         * 一级分类：选中分类
         */
        selectNav(e) {
            let _this = this;

            _this.setData({
                curNav: e.target.dataset.id,
                curIndex: parseInt(e.target.dataset.index),
                scrollTop: 0
            });
        }
    }
};
</script>
<style>
@import './index.css';
</style>
