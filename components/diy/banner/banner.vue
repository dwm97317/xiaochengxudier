<template>
    <!-- banner轮播 -->
    <view class="diy-banner">
        <swiper
            :autoplay="autoplay"
            :class="'banner-box swiper-box dot-' + itemStyle.btnShape"
            :duration="duration"
            :circular="true"
            :indicator-dots="indicatorDots"
            :interval="params.interval"
            :indicator-color="itemStyle.btnColor"
            indicator-active-color="#000"
            @change="_bindChange"
            :data-item-key="itemIndex"
            :style="'height: ' + imgHeights[imgCurrent] + 'rpx'"
        >
            <swiper-item v-for="(banner, index) in dataList" :key="index">
                <image
                    mode="widthFix"
                    @tap.stop.prevent="navigationTo"
                    :data-url="banner.linkUrl"
                    class="slide-image"
                    @load="_imagesHeight"
                    :src="banner.imgUrl"
                    :data-id="index"
                    :data-item-key="itemIndex"
                ></image>
            </swiper-item>
        </swiper>
        <!-- 顶部置灰 -->
        <!-- <view class="linear"></view>  -->
    </view>
</template>

<script>
const app = getApp();
export default {
    data() {
        return {
            // banner轮播组件属性
            indicatorDots: true,

            // 是否显示面板指示点
            autoplay: true,

            // 是否自动切换
            duration: 800,

            // 滑动动画时长
            imgHeights: [],

            // 图片的高度
            // 当前banne所在滑块指针
            imgCurrent: 0,

            banner: {
                linkUrl: '',
                imgUrl: ''
            }
        };
    },
    options: {},
    /**
     * 组件的属性列表
     * 用于组件自定义设置
     */
    props: {
        itemIndex: String,
        itemStyle: Object,
        dataList: Array,
        params: Object
    },
    /**
     * 组件的方法列表
     * 更新属性和数据的方法与更新页面数据的方法类似
     */
    methods: {
        /**
         * 计算图片高度
         */
        _imagesHeight: function (e) {
            let imgwidth = e.detail.width;
            let imgheight = e.detail.height;
            let // 宽高比
                ratio = imgwidth / imgheight; // 计算的高度值
            // 获取图片真实宽度
            let viewHeight = 750 / ratio;
            let imgHeights = this.imgHeights; // 把每一张图片的高度记录到数组里
            imgHeights.push(viewHeight);
            this.setData({
                imgHeights
            });
        },

        /**
         * 记录当前指针
         */
        _bindChange: function (e) {
            this.setData({
                imgCurrent: e.detail.current
            });
        },

        /**
         * 跳转到指定页面
         */
        navigationTo: function (e) {
            app.globalData.navigationTo(e.currentTarget.dataset.url);
        }
    }
};
</script>
<style>
@import './banner.css';
</style>
