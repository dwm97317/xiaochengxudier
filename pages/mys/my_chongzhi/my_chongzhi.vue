<template>
  <view class="indexs">
    <view class="header header_wi" :style="'padding-top: ' + navH + 'px;'">
      <view
        class="header_height"
        :style="
          'height:' +
          gaodu +
          'px;line-height:' +
          gaodu +
          'px;top:' +
          gaodutops +
          'px;'
        "
      >
        <view class="index_h_cont3">
          <view class="index_wenben_img" @tap="jumpzuo"
            ><image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image
          ></view>
          <view class="index_wenben">{{
            $t("page_my_chongzhi.recharge")
          }}</view>
        </view>
      </view>
      <view class="coloe_title">s</view>
    </view>
    <view
      class="index_center"
      :style="'padding-top:' + (navH + 50) + 'px;padding-bottom:130rpx;'"
    >
      <view class="my_chongzhi_center">
        <view class="my_chongzhi_item1">
          <image :src="imgUrl + '/dzx_img127.png'"></image>
          <view class="my_chongzhi_item1_txt">
            <view class="my_chongzhi_item1_t1"
              >{{ $t("page_my_chongzhi.my_balance") }}（{{
                price_mode.unit
              }}）</view
            >
            <view class="my_chongzhi_item1_t2">{{
              rechargelist.userInfo.balance
            }}</view>
          </view>
        </view>
        <view class="my_chongzhi_item2">
          <view class="my_chongzhi_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_chongzhi.recharge_amount") }}</text>
          </view>
          <view class="my_chongzhi_item2_input plan">
            <view
              :class="'planname' + ' ' + (planbg == index ? 'planbg' : '')"
              :data-id="item.plan_id"
              :data-type="index"
              :data-jin="item.money"
              @tap="planname"
              v-for="(item, index) in rechargelist.planList"
              :key="item.plan_id"
            >
              {{ item.plan_name }}
            </view>
          </view>
        </view>
        <view
          class="my_chongzhi_item2"
          v-if="rechargelist.setting.is_custom == 1"
        >
          <view class="my_chongzhi_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_chongzhi.custom_amount") }}</text>
          </view>
          <view class="my_chongzhi_item2_input"
            ><input
              type="digit"
              :placeholder="$t('page_my_chongzhi.pleas_enter_recharge_amount')"
              @input="chongzhiFun"
          /></view>
        </view>
        <view class="my_chongzhi_item3">
          <view class="my_chongzhi_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_chongzhi.payment_method") }}</text>
          </view>
          <view class="my_chongzhi_item3_list">
            <block v-for="(item, index) in payTypes" :key="index">
              <view
                class="my_chongzhi_item3_cont"
                :data-type="item.value"
                @tap="paytypeChange"
              >
                <view class="my_chongzhi_item3_cont_l">
                  <image :src="item.icon"></image>
                  <text>{{ item.name }}</text>
                </view>
                <view
                  class="my_chongzhi_item3_cont_r"
                  v-if="paytype == item.value"
                >
                  <image :src="imgUrl + '/dzx_img131.png'" />
                </view>
                <view class="my_chongzhi_item3_cont_r" v-else>
                  <image :src="imgUrl + '/dzx_img132.png'" />
                </view>
              </view>
            </block>
          </view>
        </view>
        <!--                <view class="my_chongzhi_item4">
                    <view class="my_chongzhi_item2_title">
                        <image :src="imgUrl+'/dzx_img47.png'"></image>
                        <text>充值币种</text>
                    </view>
                    <view class="my_chongzhi_item4_txt">
                        <text>人民币</text>
                        <image :src="imgUrl+'/dzx_img133.png'"></image>
                    </view>
                </view> -->
        <view class="my_chongzhi_item4">
          <view class="my_chongzhi_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_chongzhi.kind_tips") }}</text>
          </view>
          <view class="my_chongzhi_item4_txt">
            <view class="my_huikuan_item1_cont"
              ><rich-text :nodes="rechargelist.setting.describe"></rich-text
            ></view>
          </view>
        </view>
      </view>

      <view class="baoguo_btns" v-if="rechargelist.setting.is_entrance == 1">
        <view class="baoguo_btns_posi">
          <view class="baoguo_btn" @tap="querenchongzhi">{{
            $t("page_my_chongzhi.confirm_recharge")
          }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
// pages/shouye/shouye_zkc/shouye_zkc.js
const app = getApp();
let request = require("../../../utils/require");
import { PAYMENTSCENARIO } from "@/utils/enum/order/PayType";

export default {
  data() {
    return {
      navH: app.globalData.navHeight,
      gaodu: app.globalData.height,
      gaodutops: app.globalData.top,
      imgUrl: app.globalData.imgUrl,
      chongzhi: "",
      planbg: 0,
      planId: "",
      optionsid: "",
      rechargelist: "",
      rtype: 1,
      paysetting: uni.getStorageSync("paytype"),
      price_mode: uni.getStorageSync("price_mode"),
    };
  },
  /**
   * 生命周期函数--监听页面加载
   */ onLoad(options) {
    var that = this;
    that.optionsid= options.yue
    console.log(options.yue, "yue");
  },
  onShow() {
    this.getBalancePaySetting();
    var that = this;
    that.Recharge();
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {},
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {},
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {},
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {},
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {},
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {},
  methods: {
    planname(e) {
      var that = this;
      console.log(e.currentTarget.dataset.type, 666);
      that.planbg= e.currentTarget.dataset.type
	  that.chongzhi= e.currentTarget.dataset.jin
	  that.planId= e.currentTarget.dataset.id
    },
    querenchongzhi() {
      if (this.chongzhi < 0.1) {
        uni.showToast({
          icon: "none",
          title: "自定义金额不可小于0.1",
        });
      } else {
        var data = {
          planId: this.planId,
          customMoney: this.chongzhi,
          token: uni.getStorageSync("token"),
          paytype: this.paytype,
        };
        this.pay(data, PAYMENTSCENARIO.TOPUP)
          .then(() => {
            setTimeout((res) => {
              uni.showToast({
                title: "充值成功",
              });
              uni.navigateTo({
                url: "/pages/my/my",
              });
            }, 1000);
          })
          .catch((err) => {
            console.error(err);
          });
      }
    },

    Recharge() {
      var that = this;
      var data = {
        customMoney: that.chongzhi,
        token: uni.getStorageSync("token"),
      };
      request
        .post(
          `index.php?s=/api/recharge/index&wxapp_id=` +
            uni.getStorageSync("web_id"),
          data
        )
        .then((res) => {
          if (res.data.code == 1) {
            that.rechargelist= res.data.data
            if (that.rechargelist.planList.length > 0) {
              that.chongzhi= that.rechargelist.planList[0].money
               that.planId= that.rechargelist.planList[0].plan_id
            }
          }
        });
    },

    jumpzuo() {
      uni.navigateBack();
    },

    chongzhiFun(e) {
      this.chongzhi= e.detail.value
      this.planId= ""
      console.log(this.chongzhi, 666);
    },
  },
};
</script>
<style>
@import "./my_chongzhi.css";
</style>
