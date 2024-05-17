<template>
    <!-- 辅助线 -->
    <view class="diy-guide" :style="'padding: ' + itemStyle.paddingTop + 'px 0; background: ' + itemStyle.background + ';'">
        <view class="line" :style="'border-top: ' + itemStyle.lineHeight + 'px ' + itemStyle.lineStyle + ' ' + itemStyle.lineColor + ';'"></view>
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
        itemStyle: Object
    }
};
</script>
<style>
@import './guide.css';
</style>
