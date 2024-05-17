<template>
    <!-- 商品组 -->
    <view class="diy-bargainGoods" :style="'background: ' + itemStyle.background + ';'">
        <view class="goods-item dis-flex" v-for="(dataItem, index) in dataList" :key="index">
            <form @submit="_onTargetGoods" :report-submit="true">
                <button formType="submit" class="btn-normal dis-flex" :data-id="dataItem.active_id">
                    <view class="goods-item--container dis-flex">
                        <!-- 商品图片 -->
                        <view class="goods-image">
                            <image class="image" :src="dataItem.goods_image"></image>
                        </view>
                        <view class="goods-info">
                            <!-- 商品名称 -->
                            <view class="goods-name">
                                <text class="twolist-hidden">{{ dataItem.goods_name }}</text>
                            </view>
                            <!-- 参与的用户头像 -->
                            <view v-if="dataItem.helps_count > 0" class="peoples dis-flex">
                                <view class="user-list dis-flex">
                                    <view class="user-item-avatar" v-for="(help, index1) in dataItem.helps" :key="index1">
                                        <image class="image" :src="help.user.avatarUrl"></image>
                                    </view>
                                </view>
                                <view class="people__text">
                                    <text>{{ dataItem.helps_count }}{{$t('m.kanjia')}}</text>
                                </view>
                            </view>
                            <!-- 商品原价 -->
                            <view class="goods-price">
                                <text>￥{{ dataItem.original_price }}</text>
                            </view>
                            <!-- 砍价低价 -->
                            <view class="floor-price">
                                <text class="small">{{$t('m.zuidi')}}￥</text>
                                <text class="big">{{ dataItem.floor_price }}</text>
                            </view>
                            <!-- 操作按钮 -->
                            <view class="opt-touch">
                                <view class="touch-btn">
                                    <text>{{$t('m.lijicanjia')}}</text>
                                </view>
                            </view>
                        </view>
                    </view>
                </button>
            </form>
        </view>
    </view>
</template>

<script>
const app = getApp();
export default {
    data() {
        return {
            dataItem: {
                active_id: '',
                goods_image: '',
                goods_name: '',
                helps_count: 0,
                helps: [],
                original_price: '',
                floor_price: ''
            },

            help: {
                user: {
                    avatarUrl: ''
                }
            }
        };
    },
    options: {
        addGlobalClass: true
    },
    /**
     * 组件的属性列表
     * 用于组件自定义设置
     */
    props: {
        itemIndex: String,
        itemStyle: Object,
        params: Object,
        dataList: Object
    },
    /**
     * 组件的方法列表
     * 更新属性和数据的方法与更新页面数据的方法类似
     */
    methods: {
        /**
         * 跳转商品详情页
         */
        _onTargetGoods(e) {
            // 记录formid
            app.globalData.saveFormId(e.detail.formId);
            uni.navigateTo({
                url: `/pages/bargain/goods/index?active_id=${e.detail.target.dataset.id}`
            });
        }
    }
};
</script>
<style>
@import './index.css';
</style>
