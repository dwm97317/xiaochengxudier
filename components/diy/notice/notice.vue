<template>
    <!-- 公告组 -->
    <view class="diy-notice">
        <zan-noticebar
            :leftIcon="params.icon"
            :text="params.text"
            :color="itemStyle.textColor"
            :background-color="itemStyle.background"
            :paddingTop="itemStyle.paddingTop"
            :scrollable="true"
        />
    </view>
</template>

<script>
import zanNoticebar from '../../noticebar/index.vue';
export default {
    data() {
        return {};
    },
    components: {
        zanNoticebar
    },
    options: {},
    /**
     * 组件的属性列表
     * 用于组件自定义设置
     */
    props: {
        itemIndex: String,
        itemStyle: Object,
        params: Object
    }
};
</script>
<style>
@import './notice.css';
</style>
