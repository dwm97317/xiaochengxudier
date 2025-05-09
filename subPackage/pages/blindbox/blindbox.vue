<template>
  <view class="containers" :style="'background:url('+imgUrl + '/bg_manghe.png);background-size: 179% 135%;'">
    <!-- 顶部导航 -->
    <view class="nav-bar" :style="{ height: navH + 'px', paddingTop: gaodutops + 'px' }">
      <view class="nav-left" @tap="goBack">
        <image :src="imgUrl + '/mh-arrow-left.png'" mode="aspectFit" class="back-icon"></image>
      </view>
    </view>
    
    <!-- 标题区域 -->
    <view class="title-area">
      <image :src="imgUrl + '/mh_title.png'" mode="aspectFit" class="title-img"></image>
    </view>
	<!-- 规则弹窗 -->
	<view class="rule-area" @tap="showRules">
	  <text class="rules-text">规则</text>
	</view>
	<!-- 我的奖品 -->
	<view class="jiang-area" @click="showModal = true">
	  <text class="jiang-area-text">{{ setting.button_my }}</text>
	</view>
    <!-- 礼盒展示区 -->
    <view class="gift-box-area">
      <view class="gift-box">
        <video :src="imgUrl + '/manghe.mp4'" class="box-img filter-effect" autoplay loop 
		:show-progress="false"
		:controls="false"></video>
      </view>
    </view>
    
    <!-- 奖品展示区 -->
    <view class="prize-display">
    	<swiper 
    	  :indicator-dots="false" 
    	  :autoplay="prizes.length > 3" 
    	  :interval="3000" 
    	  :duration="500"
    	  class="prize-item"
    	  :circular="true"
    	  :display-multiple-items="3"
    	  @change="onSwiperChange"
    	>
    	  <swiper-item v-for="(item, index) in prizes" :key="index">
    		<view class="prize-container" :class="{ active: currentIndex === index-1 }">
    		  <view class="prize-box">
    		    <image :src="item.image" mode="aspectFit" class="prize-img" />
				<image :src="imgUrl + '/mh_boxpng.png'" mode="aspectFit" class="prize-gift"/>
    		    <view class="prize-base">
    		      <view class="base-glow"></view>
    		    </view>
    		  </view>
    		  <!-- <text class="prize-name">{{item.name}}</text> -->
    		</view>
    	  </swiper-item>
    	</swiper>
    </view>
    
    <!-- 底部按钮区 -->
    <view class="bottom-btns">
      <view class="share-btn" @tap="onShare" v-if="setting.is_wall_open==1">
		  <image class="share-image" :src="imgUrl + '/fenxiangqiang.png'"></image>
		  <text>分享墙</text>
	   </view>
      <view class="draw-btn" @tap="startDraw" v-if="setting.is_open==1">
		  <image class="share-image" :src="imgUrl + '/quchoujiang.png'"></image>
		  <text>{{ setting.button_cj }}</text>
	  </view>
      <view class="share-btn" @tap="goShare" v-if="setting.is_wall_open==1">
		  <button open-type="share">
			  <image class="share-image" :src="imgUrl + '/qufenxiang.png'"></image>
			  <text class="qufenxiang">去分享</text>
		  </button>
	  </view>
    </view>
	<view v-if="showModal==true" class="mh-content">
		<view class="mh-title" >
			<view class="mh-center">
				<text>我的抽奖记录</text>
			</view>
			<view class="mh-des" v-for="(item,index) in blindboxloglist">
				<text>{{ item.content }} - {{ item.create_time }} </text>
			</view>
			<view class="mh-close" @click="showModal=false">
				<image :src="imgUrl + '/mh-close.png'"></image>
			</view>
		</view>
	</view>
  </view>
</template>

<script>
const app = getApp();
let request = require('../../../utils/require');
export default {
  data() {
    return {
      navH: app.globalData.navHeight,
      gaodutops: app.globalData.top,
      imgUrl: app.globalData.imgUrl,
	  showModal: false,
      prizes: [
        { name: '电脑', image: app.globalData.imgUrl+'/mh_wupin.png' },
		{ name: '鼠标', image: app.globalData.imgUrl+'/mh_wupin.png' },
        { name: '耳机', image: app.globalData.imgUrl+'/mh_wupin.png' },
        { name: '笔记本', image:app.globalData.imgUrl+ '/mh_wupin.png' },
      ],
      currentIndex: 0,
	  setting:[],
	  blindboxloglist:[]
    }
  },
  //用户点击右上角分享朋友圈
  onShareTimeline: function() {
  	var that = this;
  	return {
  		title: that.setting.name,
  		query: {
  			key: '/pages/index/index'
  		},
  		imageUrl: that.setting.file_path
  	};
  },
  //分享
  onShareAppMessage: function(options) {
  	var that = this;
  	var thisUserInfo = uni.getStorageSync('userInfo');
  	var shareObj = {
  		title: that.setting.blindbox_name,
  		desc: that.setting.blindbox_name,
  		// 默认是小程序的名称(可以写slogan等)
  		path: '/pages/index/index?scene=uid%3A' + thisUserInfo.user_id,
  		// 默认是当前页面，必须是以‘/’开头的完整路径
  		imageUrl: that.setting.file_path,
  		//自定义图片路径，可以是本地文件路径、代码包文件路径或者网络图片路径，支持PNG及JPG，不传入 imageUrl 则使用默认截图。显示图片长宽比是 5:4
  		success: function(res) {
  			// 转发成功之后的回调
  			if (res.errMsg == 'shareAppMessage:ok') {
  			}
  		},
  		fail: function() {
  			// 转发失败之后的回调
  			if (res.errMsg == 'shareAppMessage:fail cancel') {
  				// 用户取消转发
  			} else {
  				if (res.errMsg == 'shareAppMessage:fail') {
  				}
  			}
  		}
  	};
  	return shareObj;
  },
  onLoad(options) {
  },
  onShow() {
  	var that = this;
  	that.settingFun();
	that.getBlindboxLog();
  },
  methods: {
	//设置
	settingFun() {
	var that = this;
		var data = {
			token: uni.getStorageSync('token')
		};
		request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
			if (res.data.code == 1) {
				that.setting= res.data.data.blindbox
			} else {
				uni.showToast({
					title: res.data.msg,
					icon: 'none'
				});
			}
		});
	},
	getBlindboxLog(){
		var that = this;
		var data = {
			token: uni.getStorageSync('token')
		};
		request.post(`index.php?s=/api/blindbox/blindboxwlog&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
			if (res.data.code == 1) {
				that.blindboxloglist= res.data.data.list
			} else {
				uni.showToast({
					title: res.data.msg,
					icon: 'none'
				});
			}
		});
	},
    goBack() {
      uni.navigateBack();
    },
    showRules() {
	  var that = this;
      uni.showModal({
        title: that.setting.blindbox_name+'规则',
        content: that.setting.describe,
        showCancel: false
      });
    },
    startDraw() {
      // 实现抽奖逻辑
      uni.showLoading({
        title: '开盒中...'
      });
	  var that = this;
	  var data = {
	  	token: uni.getStorageSync('token')
	  };
	  request.post(`index.php?s=/api/blindbox/Lottery&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
	  		if (res.data.code == 1) {
				uni.hideLoading();
				if(res.data.data.type==10){
					uni.showModal({
					  title: '温馨提示',
					  content: '恭喜抽到！'+ res.data.data.coupon.name,
					  confirmText: '查看',
					  cancelText: '继续',
					  success: function (res) {
					    if (res.confirm) {
					       uni.navigateTo({
								url:'/pages/mys/my_yhq/my_yhq'
					       })
					    } else if (res.cancel) {
					      console.log('用户点击取消');
					    }
					  }
					});
				}
				if(res.data.data.type==20){
					uni.showModal({
					  title: '温馨提示',
					  content: '恭喜抽到！'+ res.data.data.goods_desc,
					  confirmText: '查看',
					  cancelText: '继续',
					  success: function (res) {
					    if (res.confirm) {
					       uni.navigateTo({
								url:'/pages/indexs/dairuku/dairuku'
					       })
					    } else if (res.cancel) {
					      console.log('用户点击取消');
					    }
					  }
					});
				}
	  			that.getBlindboxLog();
	  		} else {
				setTimeout(() => {
				  uni.showToast({
				  	title: res.data.msg,
				  	icon: 'none'
				  });
				}, 1500);
				return false;
	  		}
	  });
	  
      
    },
    onShare() {
      uni.navigateTo({
        url: '/subPackage/pages/blindboxwall/blindboxwall'
      });
    },
    goShare() {
	  var that = this;
      uni.share({
        provider: "weixin",
        scene: "WXSceneSession",
        type: 0,
        title: that.setting.blindbox_name,
        success: function (res) {
          console.log("success:" + JSON.stringify(res));
        },
        fail: function (err) {
          console.log("fail:" + JSON.stringify(err));
        }
      });
    },
    onSwiperChange(e) {
      this.currentIndex = e.detail.current;
    }
  }
}
</script>

<style lang="scss">
.containers {
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  position: relative;
  background-repeat: no-repeat;
  background-size: 100% 67%;
}
.mh-content{
	background:#000000ba;
	width: 100%;
	height: 100vh;
	z-index: 999;
	display: flex;
	justify-content: center;
	.mh-center{
		text-align: center;
		padding: 10px 0 10px 0;
		font-weight: 900;
		font-size: 18px;
	}
	.mh-title{
		color: #1c1c1c;
		width: 80%;
		height: 400px;
		background: #ffffff;
		border-radius: 8px;
		padding: 10px;
		position: relative;
		overflow: scroll;
		.mh-des{
			padding: 10px 0px;
				text{
					padding:10px 0px;
				}
			}
		.mh-close{
			position: absolute;
			right: 12px;
			top: 9px;
			image{
				width: 20px;
				height: 20px;
			}
		}
	}
}
.rule-area{
	position: absolute;
	left:0px;
	top: 30%;
	width: 104rpx;
	height: 56rpx;
	line-height: 56rpx;
	text-align: center;
	background: rgba(255,255,255,0.2);
	border-radius: 0rpx 200rpx 200rpx 0rpx;
	border: 2rpx solid rgba(255,255,255,0.1);
	z-index: 99;
	.rules-text{
		font-weight: 500;
		font-size: 28rpx;
		color: #FFFFFF;
	}
}
.jiang-area{
	position: absolute;
	right:0px;
	top: 30%;
	width: 58rpx;
	height: 182rpx;
	background: #1D2843;
	box-shadow: inset 2rpx 0rpx 0rpx 0rpx #0188FE;
	border-radius: 16rpx 0rpx 0rpx 16rpx;
	z-index: 99;
	.jiang-area-text{
		width: 26px;
		height: 100px;
		font-weight: 600;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 16px;
		color: #FFFFFF;
		line-height: 20px;
		text-align: end;
		font-style: normal;
		text-transform: none;
	}
}
.nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 32rpx;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  
  .nav-left {
    width: 80rpx;
    height: 80rpx;
    display: flex;
    align-items: center;
    
    .back-icon {
      width: 48rpx;
      height: 48rpx;
    }
  }
  
  .nav-right {
    background: rgba(0, 0, 0, 0.3);
    padding: 8rpx 24rpx;
    border-radius: 30rpx;
    
    .rules-text {
      color: #fff;
      font-size: 28rpx;
    }
  }
}

.title-area {
    display: flex;
    justify-content: center;
  
  .title-img {
    width: 83vw;
  }
}

.gift-box-area {
    display: flex;
    justify-content: center;
    width: 94vw;
    position: relative;
    display: flex;
    position: fixed;
    top: 210px;
  .gift-box {
    position: relative;
    .box-img {
	  width: 160vw;
	  height: 100vw;
    }
	.filter-effect{
		/* 组合滤变暗  */
	  filter:brightness(0.8) ;
	}
  }
}

.prize-display {
    position: fixed;
    bottom: 120px;
    width: 100%;
    
    .prize-item {
        width: 100%;
        height: 360rpx;
        
        .prize-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100%;
            transition: all 0.3s ease;
            transform: scale(0.8); // 默认缩小状态
            
            &.active {
                transform: scale(1.2); // 中间项放大
                
                .prize-box {
                    .prize-img {
                        width: 200rpx; // 中间项图片放大
                        height: 200rpx;
                    }
                    .prize-gift{
						animation: smoothSwing 3s ease-in-out infinite;
						position: absolute;
						top: 43px;
						left: 30px;
						width: 50px;
						height: 50px;
						z-index: 33;
					}
                    .prize-base {
                        width: 220rpx; // 中间项底座放大
                        height: 70rpx;
                        
                        .base-glow {
                            width: 180rpx;
                            height: 50rpx;
                        }
                    }
                }
            }
            
            .prize-box {
                    position: relative;
                    width: 114px;
                    /* height: 160px; */
                    display: flex;
                    /* height: 160px;; */
                    flex-wrap: column;
                    align-items: center;
                .prize-img {
                    width: 116px;
                    height: 130px;
                    z-index: 2;
                    margin-bottom: 20rpx;
                    transition: all 0.3s ease;
                }
                .prize-gift{
					animation: smoothSwing 3s ease-in-out infinite;
                	position: absolute;
                	top: 43px;
                	left: 30px;
                	width: 50px;
                	height: 50px;
                	z-index: 33;
                }
                .prize-base {
                    position: absolute;
                    bottom: 0;
                    width: 180rpx;
                    height: 60rpx;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                    
                    .base-glow {
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        width: 140rpx;
                        height: 40rpx;
                        filter: blur(10px);
                        border-radius: 50%;
                        transition: all 0.3s ease;
                    }
                }
            }
            
            .prize-name {
                color: #fff;
                font-size: 28rpx;
                margin-top: -6px;
                text-align: center;
            }
        }
    }
}

.bottom-btns {
    display: flex;
    justify-content: center;
    padding: 0 4%;
    /* margin-top: 22px; */
    /* gap: 17px; */
    position: fixed;
    bottom: 50px;
    width: 92%;
  .share-btn, .draw-btn {
    font-size: 32rpx;
    text-align: center;
  }
  
  .share-btn {
	   display: flex;
       flex-direction: column;
       align-items: center;
       justify-content: space-between;
	   .share-image{
			width:40px;
			height: 40px;
		}
		text{
			font-weight: 400;
			font-size: 32rpx;
			color: rgba(255,255,255,0.5);
			line-height: 30rpx;
			text-align: left;
		}
		button{
			font-weight: 400;
			font-size: 32rpx;
			color: rgba(255,255,255,0.5);
			line-height: 30rpx;
			text-align: left;
			background-color: transparent;
			flex-direction: column;
			align-items: center;
			justify-content: space-between;
			display: flex;
		}
		.qufenxiang{
			font-weight: 400;
			font-size: 32rpx;
			color: rgba(255,255,255,0.5);
			line-height: 30rpx;
			text-align: left;
			margin-top: 10px;
		}
  }
  
  .draw-btn {
	width: 226px;
	position: re;
	position: relative;
	.share-image{
		width: 162px;
		height: 60px;
	}
	text{
		color:#fff;
		mask-image: linear-gradient(0deg, #FFFFFF 0%, #FFFFFF 9%, rgba(255,255,255,0.8) 71%, rgba(255,255,255,0.65) 100%);
		position: absolute;
		top: 13px;
		font-size: 26px;
		left: 72px;
		display: flex;
		justify-content: center;
		font-weight: 900;
	}
  }
  
  @keyframes smoothSwing {
    0%, 100% {
      transform: rotate(-10deg);
    }
    50% {
      transform: rotate(10deg);
    }
  }
}
</style>