<template>
    <!-- 关注公众号 -->
    <view class="diy-officialAccount">
        <block>
            <!-- #ifdef MP-WEIXIN -->
            <!-- [miniprogram-to-uniapp] 公众号关注组件 仅微信小程序支持 -->
            <official-account></official-account>
            <!-- #endif -->

            <!-- #ifndef MP-WEIXIN -->
            <view>当前为非微信小程序环境，不支持公众号关注组件，请自行调整当前节点内容！</view>
            <!-- #endif -->
        </block>
    </view>
</template>

<script>
export default {
    data() {
        return {};
    },
    options: {},
    /**
     * 组件的属性列表
     * 用于组件自定义设置
     */
    props: {
        itemIndex: String,
        itemStyle: Array,
        params: Object
    }
};
</script>
<style>
@import './index.css';
</style>
