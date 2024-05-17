<template>
    <!-- 辅助空白 -->
    <view class="diy-blank" :style="'height: ' + itemStyle.height + 'px; background: ' + itemStyle.background + ';'"></view>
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
@import './blank.css';
</style>
