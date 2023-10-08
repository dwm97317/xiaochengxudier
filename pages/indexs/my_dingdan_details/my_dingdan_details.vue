<template>
  <view class="indexs">
    <view
      :class="'header ' + (banertrue ? 'header_lan' : '')"
      :style="'padding-top: ' + navH + 'px;'"
    >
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
            ><image :src="imgUrl + '/dzx_img22.png'" mode="widthFix"></image
          ></view>
          <view class="index_wenben baise">{{
            $t("page_my_dingdan_details.my_order")
          }}</view>
        </view>
      </view>
      <view class="coloe_title">s</view>
    </view>
    <block v-for="(item, index) in arrlist" :key="index">
      <view class="index_banner" v-if="item.id == xiangqingdetail.status">
        <image :src="imgUrl + item.img" mode="widthFix"></image>
        <view class="index_banner_wenbens">
          <view class="index_banner_wenbens_t1">{{ item.name }}</view>
          <view class="index_banner_wenbens_t2">{{ item.title }}</view>
        </view>
      </view>
    </block>

    <view class="index_center">
      <view class="my_dingdan_details_center">
        <view class="my_dingdan_details_item1">
          <view
            class="my_dingdan_details_item1_dis"
            v-if="xiangqingdetail.address.name"
          >
            <view class="my_dingdan_details_item1_dis_l">
              <image :src="imgUrl + '/dzx_img45.png'"></image>
              <view class="my_dingdan_details_item1_txt">
                <view class="my_dingdan_details_item1_t1"
                  >{{ xiangqingdetail.address.name }}
                  {{ xiangqingdetail.address.phone }}</view
                >
                <view class="my_dingdan_details_item1_t2">
                  {{ xiangqingdetail.address.country
                  }}{{
                    setting.address_setting.is_province == 1
                      ? xiangqingdetail.address.province
                      : ""
                  }}
                  {{
                    setting.address_setting.is_city == 1
                      ? xiangqingdetail.address.city
                      : ""
                  }}{{
                    setting.address_setting.is_detail == 1
                      ? xiangqingdetail.address.detail
                      : ""
                  }}
                </view>
              </view>
            </view>
            <view
              class="my_dingdan_details_item1_t3"
              v-if="
                xiangqingdetail.status != 9 &&
                xiangqingdetail.status != 10 &&
                xiangqingdetail.status != 11
              "
              @tap="genghuandizhi"
              :data-id="xiangqingdetail.id"
            >
              {{ $t("page_my_dingdan_details.replace") }}
            </view>
          </view>
          <view
            class="my_dingdan_details_item1_dis"
            v-else
            @tap="genghuandizhi"
          >
            <view class="my_querendb_item1_l">
              <image :src="imgUrl + '/dzx_img164.png'"></image>
              <text>{{
                $t("page_my_dingdan_details.add_shipping_address")
              }}</text>
            </view>

            <view class="my_querendb_item1_r"
              ><image :src="imgUrl + '/dzx_img165.png'"></image
            ></view>
          </view>

          <view class="my_dingdan_details_item1_img"
            ><image :src="imgUrl + '/dzx_img46.png'"></image
          ></view>
        </view>
        <view class="my_dingdan_details_item2">
          <view class="my_dingdan_details_item2_dis">
            <image :src="imgUrl + '/dzx_img51.png'"></image>
            <text
              >{{ $t("page_my_dingdan_details.order_number")
              }}{{ xiangqingdetail.order_sn }}</text
            >
          </view>
          <view
            class="my_dingdan_details_item2_dis"
            v-if="
              xiangqingdetail.status == 6 ||
              xiangqingdetail.status == 7 ||
              xiangqingdetail.status == 8 ||
              xiangqingdetail.status == 9
            "
          >
            <image :src="imgUrl + '/dzx_img51.png'"></image>
            <text>
              {{ $t("page_my_dingdan_details.international_waybill_number")
              }}{{
                xiangqingdetail.t_order_sn
                  ? xiangqingdetail.t_order_sn
                  : $t("page_my_dingdan_details.No_available")
              }}
            </text>
            <view
              v-if="xiangqingdetail.t_order_sn"
              class="cangkudizhi_item1_t3"
              @tap="fuzhi"
              :data-name="xiangqingdetail.t_order_sn"
            >
              {{ $t("page_my_dingdan_details.copy_tracking_number") }}
            </view>
          </view>
          <view
            class="my_dingdan_details_item2_dis"
            v-if="xiangqingdetail.status != 1"
          >
            <image :src="imgUrl + '/dzx_img51.png'"></image>
            <text
              >{{ $t("page_my_dingdan_details.payment_mode")
              }}{{ xiangqingdetail.pay_type_title }}</text
            >
          </view>
          <view class="my_dingdan_details_item2_dis">
            <image :src="imgUrl + '/dzx_img51.png'"></image>
            <text
              >{{ $t("page_my_dingdan_details.Payment_status")
              }}{{ xiangqingdetail.is_pay == 1 ? "已支付" : "未支付" }}</text
            >
          </view>
          <view class="my_dingdan_details_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_dingdan_details.package_information") }}</text>
          </view>
          <view
            class="my_dingdan_details_item2_list"
            v-for="(item, index) in xiangqingdetail.item"
            :key="index"
          >
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img23.png'"></image>
                <text>{{ $t("page_my_dingdan_details.parcel_no") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>{{ item && item.express_num }}</text>
              </view>
            </view>

            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img24.png'"></image>
                <text>{{
                  $t("page_my_dingdan_details.logistics_transportation")
                }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>{{
                  item.express_name
                    ? item.express_name
                    : $t("page_my_dingdan_details.other")
                }}</text>
              </view>
            </view>

            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img28.png'"></image>
                <text>{{
                  $t("page_my_dingdan_details.commodity_category")
                }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>{{ item.class_name }}</text>
              </view>
            </view>
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img30.png'"></image>
                <text>{{ $t("page_my_dingdan_details.long_w_h_w") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text
                  >{{ item.length }}/{{ item.width }}/{{ item.height }}/{{
                    item.weight
                  }}</text
                >
              </view>
            </view>
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img50.png'"></image>
                <text>{{ $t("page_my_dingdan_details.storage_time") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>{{ item.entering_warehouse_time }}</text>
              </view>
            </view>

            <view
              class="my_dingdan_details_item2_cont"
              v-if="item.remark != ''"
            >
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img30.png'"></image>
                <text>{{ $t("page_my_dingdan_details.remarks") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>{{ item.remark ? item.remark : "" }}</text>
              </view>
            </view>

            <view
              class="my_dingdan_details_item2_cont"
              style="display: block"
              v-if="item.packageimage != ''"
            >
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img30.png'"></image>
                <text>{{ $t("page_my_dingdan_details.package_image") }}</text>
              </view>
              <view
                style="overflow: scroll"
                class="my_dingdan_details_item2_r"
                :data-url="item"
                @click="previewImageplus"
              >
                <view
                  class="index_item5_cont_bottom_imgs"
                  v-for="(item, index1) in item.packageimage"
                  :key="index1"
                  :data-url="item"
                  :data-index="index1"
                  @click="getIndex"
                >
                  <image
                    :src="item && item.file_path"
                    mode="aspectFill"
                  ></image>
                </view>
              </view>
            </view>

            <view
              style="background: #eee; height: 1px; margin-bottom: 15px"
            ></view>
          </view>
        </view>
        <view class="my_dingdan_details_item3">
          <view class="my_dingdan_details_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_dingdan_details.selected_line") }}</text>
          </view>
          <view class="my_dingdan_details_item3_dis">
            <image
              :src="xiangqingdetail.image && xiangqingdetail.image.file_path"
              mode="aspectFill"
            ></image>
            <view class="my_dingdan_details_item3_txt">
              <view class="my_dingdan_details_item3_t1">{{
                xiangqingdetail.line.name
              }}</view>
              <view class="my_dingdan_details_item3_t2">
                {{ $t("page_my_dingdan_details.Shipping_freight") }}
                <text>{{ price_mode.unit }}{{ xiangqingdetail.free }}</text>
              </view>
              <view class="my_dingdan_details_item3_t2">
                {{ $t("page_my_dingdan_details.time_delivery") }}
                <text>{{ xiangqingdetail.line.limitationofdelivery }}</text>
              </view>
            </view>
          </view>
        </view>

        <view class="my_dingdan_details_item4">
          <view class="my_dingdan_details_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{
              $t("page_my_dingdan_details.package_information2")
            }}</text>
          </view>
          <view class="my_dingdan_details_item2_list">
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img50.png'"></image>
                <text>{{ $t("page_my_dingdan_details.gross_weight") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>{{ xiangqingdetail.weight }}{{ weight_mode.unit }}</text>
                <!-- <image src="../../images/dzx_img48.png'"></image> -->
              </view>
            </view>
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img50.png'"></image>
                <text>{{ $t("page_my_dingdan_details.long_w_h_v") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>
                  {{ xiangqingdetail.length }}/{{ xiangqingdetail.width }}/{{
                    xiangqingdetail.height
                  }}/{{ xiangqingdetail.volume }}{{ weight_mode.unit }}
                </text>
                <!-- <image src="../../images/dzx_img48.png'"></image> -->
              </view>
            </view>
          </view>
          <view class="my_dingdan_details_item2_cont">
            <view class="my_dingdan_details_item2_l">
              <image :src="imgUrl + '/dzx_img50.png'"></image>
              <text>{{ $t("page_my_dingdan_details.chargeable_weight") }}</text>
            </view>
            <view class="my_dingdan_details_item2_r">
              <text
                >{{ xiangqingdetail.cale_weight }}{{ weight_mode.unit }}</text
              >
              <!-- <image src="../../images/dzx_img48.png'"></image> -->
            </view>
          </view>
        </view>
        <view class="my_dingdan_details_item4">
          <view class="my_dingdan_details_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{
              $t("page_my_dingdan_details.shipping_information")
            }}</text>
          </view>
          <view class="my_dingdan_details_item2_list">
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img29.png'"></image>
                <text>{{ $t("page_my_dingdan_details.Base_freight") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text>{{ xiangqingdetail.free }}{{ price_mode.unit }}</text>
              </view>
            </view>
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img50.png'"></image>
                <text>{{
                  $t("page_my_dingdan_details.packaging_service")
                }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text
                  >{{ xiangqingdetail.pack_free }}{{ price_mode.unit }}</text
                >
                <!-- <image src="../../images/dzx_img48.png'"></image> -->
              </view>
            </view>
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img50.png'"></image>
                <text>{{ $t("page_my_dingdan_details.Other_expenses") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text
                  >{{ xiangqingdetail.other_free }}{{ price_mode.unit }}</text
                >
                <!-- <image src="../../images/dzx_img48.png'"></image> -->
              </view>
            </view>
            <view
              class="my_dingdan_details_item2_cont"
              v-if="xiangqingdetail.is_pay == 2"
            >
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img49.png'"></image>
                <text>{{ $t("page_my_dingdan_details.Select_coupon") }}</text>
              </view>
              <view
                v-if="couponlist.coupon_id"
                class="my_dingdan_details_item2_r"
                @tap="choosecoupon"
              >
                <text>{{ couponlist.name }}</text>
                <image
                  style="width: 14rpx; height: 24rpx"
                  :src="imgUrl + '/dzx_img42.png'"
                ></image>
              </view>
              <view
                v-if="!couponlist.coupon_id"
                class="my_dingdan_details_item2_r"
                @tap="choosecoupon"
              >
                <text>{{ $t("page_my_dingdan_details.p_Select_coupon") }}</text>
                <image
                  style="width: 14rpx; height: 24rpx"
                  :src="imgUrl + '/dzx_img42.png'"
                ></image>
              </view>
            </view>
            <view
              class="my_dingdan_details_item2_cont"
              v-if="
                xiangqingdetail.status > 2 && xiangqingdetail.user_coupon_money
              "
            >
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img49.png'"></image>
                <text>{{ $t("page_my_dingdan_details.Discount_amount") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r">
                <text
                  >{{ price_mode.unit
                  }}{{
                    xiangqingdetail.user_coupon_money
                      ? xiangqingdetail.user_coupon_money
                      : ""
                  }}</text
                >
              </view>
            </view>
          </view>
          <view class="my_dingdan_details_item4_txt">
            <text
              :style="
                xiangqingdetail.fyouhui_total != 0
                  ? 'text-decoration:line-through;color:#929292'
                  : ''
              "
            >
              {{ $t("page_my_dingdan_details.Original_price")
              }}{{ price_mode.unit }}{{ xiangqingdetail.free_total }}
            </text>
          </view>
          <view
            v-if="xiangqingdetail.fyouhui_total != 0"
            class="my_dingdan_details_item4_txt"
          >
            <text
              >{{ $t("page_my_dingdan_details.Preferential_price")
              }}{{ price_mode.unit }}{{ xiangqingdetail.fyouhui_total }}</text
            >
          </view>
        </view>
        <view
          class="my_chongzhi_item3"
          v-if="xiangqingdetail.is_pay == 2 && xiangqingdetail.status != 1"
        >
          <view class="my_chongzhi_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_dingdan_details.payment_method") }}</text>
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

        <!-- 支付方式 -->
        <view class="my_chongzhi_item3" v-if="xiangqingdetail.is_pay == 1">
          <view class="my_chongzhi_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_dingdan_details.payment_method") }}</text>
          </view>
          <view class="my_chongzhi_item3_list">
            <view
              class="my_chongzhi_item3_cont"
              v-if="xiangqingdetail.is_pay_type == 1"
            >
              <view class="my_chongzhi_item3_cont_l">
                <image :src="imgUrl + '/dzx_img128.png'"></image>
                <text>{{ $t("page_my_dingdan_details.wx_pay") }}</text>
              </view>
              <view class="my_chongzhi_item3_cont_r"
                ><image :src="imgUrl + '/dzx_img131.png'"></image
              ></view>
            </view>
            <view
              class="my_chongzhi_item3_cont"
              v-if="xiangqingdetail.is_pay_type == 2"
            >
              <view class="my_chongzhi_item3_cont_l">
                <image :src="imgUrl + '/dzx_img130.png'"></image>
                <text>{{ $t("page_my_dingdan_details.balance_payment") }}</text>
              </view>
              <view class="my_chongzhi_item3_cont_r"
                ><image :src="imgUrl + '/dzx_img131.png'"></image
              ></view>
            </view>
            <view
              class="my_chongzhi_item3_cont"
              v-if="xiangqingdetail.is_pay_type == 3 || xiangqingdetail.is_pay_type == 4"
            >
              <view class="my_chongzhi_item3_cont_l">
                <image :src="imgUrl + '/dzx_img130.png'"></image>
                <text>{{ $t("page_my_dingdan_details.hunter_pay") }}</text>
              </view>
              <view class="my_chongzhi_item3_cont_r"
                ><image :src="imgUrl + '/dzx_img131.png'"></image
              ></view>
            </view>
          </view>
        </view>
        <view
          class="my_dingdan_details_item5"
          v-if="xiangqingdetail.status == 5"
        >
          <view class="my_dingdan_details_item5_dis">
            <view class="my_dingdan_details_item5_l">
              <view class="my_dingdan_details_item5_t1"
                >{{ $t("page_my_dingdan_details.actual_payment")
                }}{{ price_mode.unit }}{{ xiangqingdetail.free_total }}</view
              >
            </view>
            <view
              class="my_dingdan_details_item5_r"
              @tap="quzhifu"
              :data-id="xiangqingdetail.id"
              >{{ $t("page_my_dingdan_details.Confirmation_payment") }}</view
            >
          </view>
        </view>
        <view class="my_dingdan_details_item3">
          <view class="my_dingdan_details_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_dingdan_details.remarks2") }}</text>
          </view>
          <view class="my_dingdan_details_item2_list">
            <view class="my_dingdan_details_item2_cont">
              <view class="my_dingdan_details_item2_l">
                <image :src="imgUrl + '/dzx_img30.png'"></image>
                <text>{{ $t("page_my_dingdan_details.remarks") }}</text>
              </view>
              <view class="my_dingdan_details_item2_r2">{{
                xiangqingdetail.remark
                  ? xiangqingdetail.remark
                  : $t("page_my_dingdan_details.no_remarks")
              }}</view>
            </view>
          </view>
        </view>
        <view class="my_dingdan_details_item3">
          <view class="my_dingdan_details_item2_title">
            <image :src="imgUrl + '/dzx_img47.png'"></image>
            <text>{{ $t("page_my_dingdan_details.Picture_information") }}</text>
          </view>
          <view class="my_dingdan_details_item2_list pcicang">
            <view class="my_dingdan_details_item2_cont">
              <view
                class="index_item5_cont_bottom_img"
                :data-url="xiangqingdetail"
                v-if="xiangqingdetail.inpackimage != ''"
                @click="previewImage"
              >
                <view
                  class="index_item5_cont_bottom_imgs"
                  v-for="(item, index1) in xiangqingdetail.inpackimage"
                  :key="index1"
                  :data-url="item"
                  :data-index="index1"
                  @click="getIndex"
                >
                  <image
                    :src="item && item.file_path"
                    mode="aspectFill"
                  ></image>
                </view>
              </view>
            </view>
          </view>
        </view>

        <view
          class="my_dingdan_details_item5"
          v-if="
            xiangqingdetail.status != 6 &&
            xiangqingdetail.status != 7 &&
            xiangqingdetail.status != 8 &&
            xiangqingdetail.status != 9
          "
        >
          <view class="my_dingdan_details_item5_dis">
            <view
              class="my_dingdan_details_item5_r2"
              @tap="quxiaodingdan"
              :data-id="xiangqingdetail.id"
              >{{ $t("page_my_dingdan_details.cancel_order") }}</view
            >
          </view>
        </view>
        <view
          class="my_dingdan_details_item5"
          v-if="xiangqingdetail.status == 6 || xiangqingdetail.status != 1"
        >
          <view
            class="my_dingdan_details_item5_dis"
            :style="
              xiangqingdetail.status == 6 ? '' : 'justify-content: flex-end;'
            "
          >
            <view
              class="my_dingdan_details_item5_btn1"
              v-if="xiangqingdetail.status != 1"
              @tap="wuliu"
              :data-id="
                xiangqingdetail.t_order_sn
                  ? xiangqingdetail.t_order_sn
                  : xiangqingdetail.item
                  ? xiangqingdetail.item[0].express_num
                  : ''
              "
            >
              {{ $t("page_my_dingdan_details.check_logistics") }}
            </view>
            <view
              class="my_dingdan_details_item5_btn2"
              v-if="xiangqingdetail.status == 6"
              @tap="querenqianshou"
              :data-id="xiangqingdetail.id"
            >
              {{ $t("page_my_dingdan_details.confirm_receipt") }}
            </view>
            <view
              class="my_dingdan_details_item5_btn2"
              v-if="xiangqingdetail.is_pay == 2"
              @tap="quzhifu"
              :data-id="xiangqingdetail.id"
            >
              {{ $t("page_my_dingdan_details.to_pay") }}
            </view>
          </view>
        </view>
        <view
          class="my_dingdan_details_item5"
          v-if="xiangqingdetail.status == 7"
        >
          <view
            class="my_dingdan_details_item5_dis"
            style="justify-content: flex-end"
          >
            <!-- <view class="my_dingdan_details_item5_btn1">删除订单</view> -->
            <view
              class="my_dingdan_details_item5_btn2"
              @tap="qupinglun"
              :data-id="xiangqingdetail.id"
              >{{ $t("page_my_dingdan_details.View_comments") }}</view
            >
            <view
              class="my_dingdan_details_item5_btn2"
              v-if="xiangqingdetail.is_pay == 2"
              @tap="quzhifu"
              :data-id="xiangqingdetail.id"
            >
              {{ $t("page_my_dingdan_details.to_pay") }}
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
// pages/shouye/shouye_zkc/shouye_zkc.js
const app = getApp();

let request = require("../../../utils/require");

export default {
  data() {
    return {
      navH: app.globalData.navHeight,
      gaodu: app.globalData.height,
      gaodutops: app.globalData.top,
      imgUrl: app.globalData.imgUrl,
      urlimg: app.globalData.urlimg,
      leixing: 4,
      rtype: 1,
      setting: uni.getStorageSync("setting"),
      weight_mode: uni.getStorageSync("weight_mode"),
      price_mode: uni.getStorageSync("price_mode"),
      paysetting: uni.getStorageSync("paytype"),
      //0是待付款，1是待审核，2是待发货，3是已发货，4是已完成
      arrlist: [
        {
          id: 1,
          name: "待查验",
          title: "您的包裹正在等待查验",
          img: "dzx_img44.png",
        },
        {
          id: 2,
          name: "待支付",
          title: "您有一笔订单未支付",
          img: "dzx_img52.png",
        },
        {
          id: 3,
          name: "已支付",
          title: "您已支付该笔订单",
          img: "dzx_img52.png",
        },
        {
          id: 4,
          name: "拣货中",
          title: "分拣员正在飞速拣货中",
          img: "dzx_img44.png",
        },
        {
          id: 5,
          name: "打包中",
          title: "打包员日以继日打包中",
          img: "dzx_img55.png",
        },
        {
          id: 6,
          name: "已发货",
          title: "您的包裹已发货",
          img: "dzx_img54.png",
        },
        {
          id: 7,
          name: "已收货",
          title: "订单已收货",
          img: "dzx_img55.png",
        },
        {
          id: 8,
          name: "已完成",
          title: "您的包裹已送达，订单已完成",
          img: "dzx_img55.png",
        },
        {
          id: -1,
          name: "问题件",
          title: "包裹为问题件，请等待处理",
          img: "dzx_img55.png",
        },
      ],

      xiangqingdetail: {
        status: "",

        address: {
          name: "",
          phone: "",
          country: "",
          province: "",
          city: "",
          region: "",
          detail: "",
        },

        id: "",
        order_sn: "",
        item: [],

        line: {
          image: "",
          name: "",
          limitationofdelivery: "",
        },

        free: "",
        weight: "",
        length: "",
        width: "",
        height: "",
        volume: "",
        cale_weight: "",
        pack_free: "",
        other_free: "",
        free_total: "",
        remark: "",
        express_num: "",
      },
      artimages: [],
      imgindex: 0,
      index1: 0,
      banertrue: false,
      ids: "",
      address_id: "",
      couponlist: [],
    };
  },
  onPageScroll: function (e) {
    if (e.scrollTop > this.navH + 50) {
      this.banertrue= true
    } else {
      this.banertrue= false
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    var that = this;
    that.ids= options.id
    that.rtype= options.rtype ? options.rtype : 1
  },
  onShow() {
    this.getPaySetting();
    var that = this;
    that.xiangqing(); //返回地址id

    let pages = getCurrentPages();
    let currPage = pages[pages.length - 1];
console.log(currPage,9999);
    if (currPage.data && currPage.data.address_id) {
      this.address_id= currPage.data.address_id
    }
    if (that.address_id) {
      that.genghuandizhi2();
    }
    console.log(currPage,9999);
    //获取优惠券信息
    if (currPage.data && currPage.data.coupon_id) {
      this.coupon_id= currPage.data.coupon_id
    }
    if (that.coupon_id) {
      that.getcoupon(that.coupon_id);
    }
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
    //复制
    fuzhi: function (e) {
      var that = this;
      uni.setClipboardData({
        data: e.currentTarget.dataset.name,
        success: function (res) {
          uni.getClipboardData({
            success: function (res) {
              uni.showToast({
                title: "复制成功",
              });
            },
          });
        },
      });
    },
    //获取优惠券
    getcoupon(e) {
      var that = this;
      var data = {
        token: uni.getStorageSync("token"),
        coupon_id: e,
      };
      request
        .post(
          `index.php?s=/api/coupon/couponDetail&wxapp_id=` +
            uni.getStorageSync("web_id"),
          data
        )
        .then((res) => {
          if (res.data.code == 1) {
            console.log(res.data.data.couponData);
            that.couponlist= res.data.data.couponData
          }
        });
      setTimeout(() => {
        that.xiangqing();
      }, 100);
    },
    getIndex(e) {
      this.imgindex= e.currentTarget.dataset.index
    },
    previewImage(e) {
      console.log(e, 88888);
      var len = e.currentTarget.dataset.url.inpackimage.length;
      console.log(len, 88888);
      var artimages = this.artimages;
      for (var i = 0; i < len; i++) {
        artimages[i] = e.currentTarget.dataset.url.inpackimage[i].file_path;
      }
      uni.previewImage({
        current: this.imgindex,
        urls: this.artimages,
      });
    },
    previewImageplus(e) {
      console.log(e, 88888);
      var len = e.currentTarget.dataset.url.packageimage.length;
      console.log(len, 88888);
      var artimages = this.artimages;
      for (var i = 0; i < len; i++) {
        artimages[i] = e.currentTarget.dataset.url.packageimage[i].file_path;
      }
      uni.previewImage({
        current: this.imgindex,
        urls: this.artimages,
      });
    },
    //查看评论
    gohotpinlun(e) {
      uni.navigateTo({
        url:
          "/pages/indexs/hotpinlun/hotpinlun?type=1&id=" +
          e.currentTarget.dataset.id,
      });
    },

    quzhifu(e) {
      var that = this;
	  console.log(e,987);
      uni.showModal({
        title: "提示",
        content: "确认是否支付？",
        success(res) {
          if (res.confirm) {
            var data = {
              token: uni.getStorageSync("token"),
              id: e.currentTarget.dataset.id,
              paytype: that.paytype,
              coupon_id: that.coupon_id,
            };
            that
              .pay(data)
              .then(() => {
                setTimeout((res) => {
                  uni.showToast({
                    title: "支付成功",
                  });
                  uni.navigateTo({
                    url: "/pages/indexs/my_dingdan/my_dingdan?id=2&type=nopay",
                  });
                }, 1000);
              })
              .catch((err) => {
                console.error(err);
                uni.showToast({
                  icon: "none",
                  title: "用户取消支付",
                });
              });
          } else {
            if (res.cancel) {
              console.log("用户点击取消");
            }
          }
        },
		
      });
    },

    //取消订单
    quxiaodingdan(e) {
      var that = this;
      var data = {
        token: uni.getStorageSync("token"),
        id: e.currentTarget.dataset.id,
      };
      uni.showModal({
        title: "取消该订单仍可能会产生额外的费用",

        success(res) {
          if (res.confirm) {
            request
              .post(
                `index.php?s=/api/package/cancle_pack&wxapp_id=` +
                  uni.getStorageSync("web_id"),
                data
              )
              .then((res) => {
                if (res.data.code == 1) {
                  uni.showToast({
                    title: res.data.data,
                  });
                  setTimeout(() => {
                    uni.navigateBack({
                      delta: 0,
                    });
                  }, 1000);
                } else {
                  uni.showToast({
                    title: res.data.msg,
                    icon: "none",
                  });
                }
              });
          } else {
            if (res.cancel) {
            }
          }
        },
      });
    },

    querenqianshou(e) {
      var that = this;
      uni.showModal({
        title: "提示",
        content: "确认签收该包裹？",

        success(res) {
          if (res.confirm) {
            var data = {
              token: uni.getStorageSync("token"),
              id: e.currentTarget.dataset.id,
            };
            request
              .post(
                `index.php?s=/api/package/signedin&wxapp_id=` +
                  uni.getStorageSync("web_id"),
                data
              )
              .then((res) => {
                if (res.data.code == 1) {
                  uni.showToast({
                    title: res.data.data,
                  });
                  setTimeout(() => {
                    uni.navigateBack({
                      delta: 0,
                    });
                  }, 1000);
                } else {
                  uni.showToast({
                    title: res.data.msg,
                    icon: "none",
                  });
                }
              });
          } else {
            if (res.cancel) {
              console.log("用户点击取消");
            }
          }
        },
      });
    },

    genghuandizhi() {
      //跳转选择地址
      uni.navigateTo({
        url: "/pages/pintuans/dizhi/dizhi?type=xuanze",
      });
    },

    choosecoupon() {
      //跳转选择地址
      uni.navigateTo({
        url:
          "/pages/mys/my_usercoupon/my_yhq?type=xuanze&free=" + this.free_total,
      });
    },

    wuliu(e) {
      uni.navigateTo({
        url: "/pages/chaxun/chaxun?id=" + e.currentTarget.dataset.id,
      });
    },

    viewCopyTextClick: function () {
      var that = this;
      uni.setClipboardData({
        data: that.xiangqingdetail ? that.xiangqingdetail.express_num : "",
        success: function (res) {
          uni.getClipboardData({
            success: function (res) {
              uni.showToast({
                title: "复制成功",
              });
            },
          });
        },
      });
    },

    qupinjia() {
      uni.navigateTo({
        url: "/pages/indexs/my_dingdan_qpj/my_dingdan_qpj",
      });
    },

    jumpzuo() {
      console.log(this.rtype, 8888888888);
      if (this.rtype == 10) {
        uni.navigateTo({
          url: "/pages/index/index",
        });
      }
      uni.navigateBack();
    },

    xiangqing() {
      var that = this;
      var data = {
        token: uni.getStorageSync("token"),
        id: that.ids,
        coupon_id: that.coupon_id,
        method: "edit",
      };
      request
        .post(
          `index.php?s=/api/package/details_pack&wxapp_id=` +
            uni.getStorageSync("web_id"),
          data
        )
        .then((res) => {
          if (res.data.code == 1) {
            that.xiangqingdetail= res.data.data
            that.free_total= res.data.data.free_total
            console.log(res, "re?");
          }
        });
    },

    genghuandizhi2() {
      var that = this;
      var data = {
        token: uni.getStorageSync("token"),
        address_id: that.address_id,
        id: that.xiangqingdetail.id,
      };
      request
        .post(
          `index.php?s=/api/package/addressUpdate&wxapp_id=` +
            uni.getStorageSync("web_id"),
          data
        )
        .then((res) => {
          if (res.data.code == 1) {
            uni.showToast({
              title: res.data.data,
            });
            that.xiangqing();
          } else {
            uni.showToast({
              title: res.data.msg,
              icon: "none",
            });
          }
        });
    },
  },
};
</script>
<style>
@import "./my_dingdan_details.css";
</style>
