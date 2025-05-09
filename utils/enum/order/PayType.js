/**
 * 枚举类：支付方式
 */
export default {
  BALANCE: {
    name: "余额支付",
    value: 10,
    isShow: true,
  },
  WECHAT: {
    name: "微信支付",
    value: 20,
    isShow: true,
  },
  HANTEPAY: {
    name: "汉特支付",
    value: 30,
    isShow: true,
  },
  OMIPAY: {
    name: "Omipay",
    value: 40,
    isShow: true,
  },
};

export const PAYMENTSCENARIO = {
  TOPUP: "top-up", // 支付
  PAY: "pay", // 充值
  GRADE: "grade", // VIP购买
};
