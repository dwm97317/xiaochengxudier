<template>
	<view style="margin-top:30px;">
		<view class="logintitle">{{ $t('login.登录') }}</view>
		<!-- <image :src="imgUrl+'icon2.png'" mode="aspectFit" class="logo"></image> -->
		<view class="img_small">
			<!-- 小思集运 -->
		</view>
		<view class="inputword">
				<view class="flex">
					<view v-if="is_phone==1" style="width: 65px; border-right: 1px solid #d9d9d9;">
							<picker mode="selector" :value="defaultIndex" :range="columns" range-key="cname"  @change="pickerConfirm">
								<view>+ {{searchForm.searchMatterEnumCode}}</view>
							</picker>
					</view>
					<view class="phonecode">
						<input border="none" v-model="phone" class=""  :placeholder="$t('login.请输入手机号')" ></input>
					</view>
				</view>
				<view class="flex">
					<input border="none" v-model="password" class="code" :placeholder="$t('login.请输入密码')" ></input>
				</view>
				<view class="login" @click="passlogin">{{ $t('login.登录') }}</view>
				<view class="agree">
					<checkbox color="#F6C416" @click.stop="checkagreeFun" :checked="checkagree" style="transform:scale(0.7)" />
					{{ $t('login.我已同意') }}<text @click='guizeshows'>『{{ $t('login.用户隐私协议') }}』</text>
				</view>
				 <view class="logotwo">
				 	<view class="smallgray" @click="findpassword">{{ $t('login.忘记密码') }}</view>
				 	<view class="smallgray" @click="zhuce">{{ $t('login.快速注册') }}</view>
				 </view>
				<view class="logotwo">
					<!-- #ifdef MP-WEIXIN -->
					<view @click="loginChange">
						<image src="../../../static/pages/images/wxlogin.png" mode="aspectFit"></image>
						<text>{{ $t('login.微信登录') }}</text>
					</view>
					 <!-- #endif -->
					 <!-- #ifdef APP-PLUS -->
					 <view @click="loginApp">
					 	<image src="../../../static/pages/images/wxlogin.png" mode="aspectFit"></image>
					 	<text>{{ $t('login.微信登录') }}</text>
					 </view>
					  <!-- #endif -->
					 <view v-if="platfrom == 'H5-WEIXIN'"  @click="H5weixinChange">
					 	<image src="../../../static/pages/images/wxlogin.png" mode="aspectFit"></image>
					 	<text>{{ $t('login.微信登录') }}</text>
					 </view>
					<!-- <view style="margin-left: 50px;" @click="jump('yanzhengmalogin/yanzhengmalogin')">
						<image src="../../../static/pages/images/xinxilogin.png" mode="aspectFit"></image>
						<text>验证码登录</text>
					</view> -->
				</view>
		</view>
		
		<view class="baoguo_guize" v-if="guizeshow">
		    <view class="baoguo_guize_banner">
		        <view class="baoguo_guize_title">《{{ guizes.article_title }}》</view>
				<view class="">
					<rich-text :nodes="article_content"></rich-text>
				</view>
		        <view class="baoguo_guize_btns" @tap="isguizeshows">
		            <view class="baoguo_guize_btns_txt">{{ $t('login.我知道了') }}</view>
		        </view>
		    </view>
		</view>
		
		<view class="bangdindixlog" v-if="checkbindphone"> 
			<view class="box">
				<view class="phonebangdin">{{ $t('login.绑定手机号') }}</view>
				<view class="codebangdindixlog" >
					<view style="width: 65px; border-right: 1px solid #d9d9d9;">
							<picker mode="selector" :value="defaultIndex" :range="columns" range-key="cname"  @change="pickerConfirm">
								<view>+ {{searchForm.searchMatterEnumCode}}</view>
							</picker>
					</view>
					<view class="phonecode">
						<input border="none" v-model="bangdinphone" class=""  :placeholder="$t('login.请输入手机号')" ></input>
					</view>
				</view>
				<view class="codebangdindixlog codeslide" >
					<input v-model="code"  class="code" :placeholder="$t('login.请输入验证码')"
						></input>
						<view v-if="!smsState" @click="getCode(bangdinphone)">{{ $t('login.获取验证码') }}</view>
						<text v-else class="un-activate">{{ $t('login.重新发送') }}({{ times }}){{ $t('login.秒') }}</text>
				</view>
				<view class="btns">
					<view class="cancel" @click="checkbindphone = false,bangdinphone = ''">{{ $t('login.取消') }}</view>
					<view class="surebangdin" @click="bindphone(bangdinphone,code)">{{ $t('login.绑定') }}</view>
				</view>
			</view>
		</view>
		
	</view>
</template>

<script>
	const app = getApp();
	let request = require('../../../utils/require');
	let platfrom = require('../../../core/platform.js')
	const times = 60;
	export default {
		data() {
			return {
				checkbindphone:false,
				platfrom:platfrom.default,
				bangdincode:'',
				bangdinphone:'',
				searchForm:{
					searchMatterEnumCode:86,
					searchMatterEnumName:'HongKong'
				},
				code:'',
				imgUrl:app.globalData.imgUrl,
				guizeshow: false,
				phone:null,
				times:60,
				smsState: false,
				password:null,
				checkagree:false,
				article_content: '',
				defaultIndex:[0],
				guizes: {
				    article_title: ''
				},
				is_phone:0,
				columns:[],
				pickerShow:false,
			}
		},
		mounted() {
			this.guize();
			this.getCountryQianZhui();
			console.log(platfrom,99)
			uni.setStorageSync('token','')
		},
		methods: {
		   pickerConfirm(e) {
		   	 this.defaultIndex = e.detail.value;
		        this.searchForm.searchMatterEnumCode = this.columns[e.detail.value].areanum;
		        this.searchForm.searchMatterEnumName = this.columns[e.detail.value].cname;
		    },		
			getCode(){
				// var reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
				if(!this.bangdinphone){
					uni.showToast({
					    title: this.$t('login.请输入手机号'),
					    icon: 'none',
					    duration: 2000
					});
					return false
				}

				let data = {
					form:{
						mobile:this.bangdinphone,
						tel_code:this.searchForm.searchMatterEnumCode,
						type:40
					}
				}
				request.post(`index.php?s=/api/captcha/sendSmsCaptcha&wxapp_id=` + uni.getStorageSync('web_id'),data).then((res) => {
				    if (res.data.code == 1) {
				       this.timer();
				    }
				});
			},
			// 执行定时器
			timer() {
			  this.smsState = true
			  const inter = setInterval(() => {
			    this.times = this.times - 1
			    if (this.times <= 0) {
			      this.smsState = false
			      this.times = times
			      clearInterval(inter)
			    }
			  }, 1000)
			},
			getCountryQianZhui() {
				var that = this;
				var data = {
					// token: uni.getStorageSync('token')
				};
				request.get(`index.php?s=/api/page/getCountryQianZhui&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						this.columns = res.data.data.list;
						this.is_phone = res.data.data.is_phone;
					}
				});
			},
			gerenxinxi() {
				var that = this;
				var data = {
					token: uni.getStorageSync('token')
				};
				request.get(`index.php?s=/api/user/detail&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						if ((res.data.data.userInfo.mobile == '' || res.data.data.userInfo.mobile == 0) && uni.getStorageSync('setting')['is_getphone'] == 1) {
								that.checkbindphone = true;
								return false;
						}
						uni.showToast({
						    title: this.$t('login.登录成功'),
						    icon: 'success',
						    duration: 2000
						});
						setTimeout(function(){
							uni.switchTab({
								url:'/pages/mine/mine'
							})
						},1000)
					}
				});
			},
			//按钮登录
			passlogin(){
				console.log(this.checkagree,999)
				if(this.checkagree == false){
					uni.showToast({
						title:this.$t('login.请先勾选隐私协议'),
						icon:'none'
					})
					return;
				}
				let data = {
					mobile:this.phone,
					password:this.password,
					tel_code:this.searchForm.searchMatterEnumCode
				}
				request.post(`index.php?s=api/passport/loginMpWxMobile&wxapp_id=` + uni.getStorageSync('web_id'),data).then((res) => {
				    if (res.data.code == 1) {
						console.log(res.data.data.token,786);
				        uni.setStorageSync('token', res.data.data.token);
						// this.islogin =true;
						uni.showToast({
						    title: this.$t('login.登录成功'),
						    icon: 'none',
						    duration: 2000
						});
				        setTimeout(function(){
				        	uni.navigateTo({
				        		url:'/pages/my/my?islogin=true'
				        	})
				        },1000)
				    }else{
						uni.showToast({
						    title: res.data.msg,
						    icon: 'none',
						    duration: 2000
						});
						return false
					}
				});
			},
			H5weixinChange(){
				if(this.checkagree == false){
					uni.showToast({
						title:this.$t('login.请先勾选隐私协议'),
						icon:'none'
					})
					return;
				}
					var that = this;
					var code = this.getUrlParam('code'); // 截取路径中的code，如果没有就去微信授权，如果已经获取到了就直接传code给后台获取openId
					var local = window.location.href;
					console.log(code, 8676);
					var redirect_url = encodeURIComponent(local); //回调的地址要编码
					if (code == null || code === '') {
						this.getUserProfile();
					} else {
						var data = {
							code: code
						};
						request.post(`index.php?s=/api/user/loginwx&wxapp_id=` + uni.getStorageSync('web_id'), data).then(result => {
							console.log(result, 678);
							that.token = result.data.data.token;
							uni.setStorageSync('token', that.token);
							uni.navigateTo({
								url:"/pages/my/my"
							})
						});
					}
			},
			getUserProfile() {
				if (!this.islogin) {
					if(platfrom.default=='H5-WEIXIN'){
						request.post(`index.php?s=/api/user/getCode&wxapp_id=` + uni.getStorageSync('web_id')).then(result => {
							console.log(result, 78);
							window.location = result.data;
						});
						
					}else{
						uni.navigateTo({
							url:"/pages/mys/login/login"
						})
					}
				}
			},
			getUrlParam(code) {
				var reg = new RegExp('(^|&)' + code + '=([^&]*)(&|$)');
				var r = window.location.search.substr(1).match(reg);
				if (r != null) return unescape(r[2]);
				return null;
			},
			loginApp(){
				let that = this;
				if(this.checkagree == false){
					uni.showToast({
						title:this.$t('login.请先勾选隐私协议'),
						icon:'none'
					})
					return;
				}
				uni.login({
					"provider": "weixin",
					"onlyAuthorize": true, // 微信登录仅请求授权认证
					success: (res) => {
						 console.log((res))
						 var data = {
						  code: res.code
						 };
						 console.log(data)
						 request.post(`index.php?s=/api/user/loginwxopen&wxapp_id=` + uni.getStorageSync('web_id'), data).then(result => {
							console.log(result,9999)
							if(result.data.code==1){
								uni.removeStorageSync('token');
								uni.setStorageSync('token', result.data.data.token);
								uni.navigateTo({
									url:"/pages/my/my"
								})
							}
						 });
				    }
				}); //获取用户登录信息
			},
			//登录/注册
			loginChange(){
				let that = this;
				if(that.checkagree == false){
					uni.showToast({
						title:this.$t('login.请先勾选隐私协议'),
						icon:'none'
					})
					return;
				}
				uni.getUserProfile({
					desc: '用于完善会员资料',
					success: result => {
						uni.login({
							success: res => {
								// 发送 res.code 到后台换取 openId, sessionKey, unionId
								if (res.code) {
									//发起网络请求
									let code = res.code; // console.log(code)
									uni.setStorageSync('userInfo', result.userInfo);
									let userInfo = uni.getStorageSync('userInfo');
									let data = {
										code: code,
										//login获取code
										user_info: userInfo,
										//用户信息
										from: 'common',
										encrypted_data: result.encryptedData,
										//加密信息
										iv: result.iv,
										signature: result.signature,
										referee_id: uni.getStorageSync('referee_id') // invited_id:wx.getStorageSync('sceneArr').user_id,
									};
									request.post(`index.php?s=/api/user/login&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
										console.log(res, '22222');
										if (res.data.code == 1) {
											that.token = res.data.data.token;
											uni.setStorageSync('token', that.token);
											uni.navigateTo({
												url:"/pages/my/my"
											})
											
										}
									});
								} else {
									uni.showToast({
										title: this.$t('login.网络似乎开小差了'),
										icon: 'none',
										duration: 2000
									});
								}
							}
						}); //获取用户登录信息
					},
					fail: res => {
						uni.showToast({
							title: this.$t('login.您没有登录，将无法使用部分功能'),
							icon: 'none',
							duration: 2000
						});
					}
				});
			},
			bindphone(e){
				console.log(this.code,3567);
				let that = this
				// var reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
				if(!e){
					uni.showToast({
					    title: this.$t('login.请输入手机号'),
					    icon: 'none',
					    duration: 2000
					});
					return false
				}
				// if(!reg_tel.test(e)){
				// 	uni.showToast({
				// 	    title: '手机号格式错误',
				// 	    icon: 'none',
				// 	    duration: 2000
				// 	});
				// 	return false
				// }

				var data = {
					token: uni.getStorageSync('token'),
					mobile:this.bangdinphone,
					smsCode:this.code,
				};
				request.get(`index.php?s=/api/user/changePhone&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						uni.showToast({
							title: res.data.msg,
							icon: 'none',
							duration: 2000
						});
						setTimeout(() => {
							uni.switchTab({
								url:'/pages/mine/mine'
							})
						}, 1000);
					}else{
						uni.showToast({
						    title: res.data.msg,
						    icon: 'none',
						    duration: 2000
						});
					}
				});
				
			},
			zhuce(){
				uni.navigateTo({
					url:'zhuce/zhuce'
				})
			},
			findpassword(){
				uni.navigateTo({
					url:'zhaohuimima/findpassword'
				})
			},
			jump(e){
				console.log(e)
				uni.navigateTo({
					url:e
				})
			},
			isguizeshows() {
				this.guizeshow = false
			},
			checkagreeFun(){
				this.checkagree = !this.checkagree;
				console.log(this.checkagree,988);
			},
			guizeshows() {
				this.guizeshow = true;
				
			},
			//验货规则
			guize() {
			    var that = this;
			    var data = {
			        token: uni.getStorageSync('token')
			    };
			    request.post(`index.php?s=/api/page/report_note&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
			        if (res.data.code == 1) {
			            var article_content = res.data.data.detail.article_content;
			            article_content = article_content.replace(/<img/gi, '<img style="max-width:100%;height:auto;display:block" ');
			            that.guizes =  res.data.data.detail,
			            that.article_content = article_content
			        }
			    });
			},
		}
	}
</script>

<style>
	.bangdindixlog{
		width: 100%;
		position: absolute;
		width: 100%;
		height: 100%;
		left: 0%;
		top: 0;
		background: rgba(0, 0, 0, .3);
		z-index: 4;
	}
	.codebangdindixlog{
		margin: 15px 0;
		display: flex;
		align-items: flex-end;
		align-items: center;
		justify-content: space-between;
		padding:3px 20px!important;
		height: 35px;
		overflow: hidden;
		background: rgba(240,240,240,1);
		border-radius: 0.920139rem;
		margin-top: 10px;
	}
	.btns view{
		display: inline-block;
		font-weight: 200;
		padding: 4px 7px;
		color: #fff;
		border-radius: 3px;
		background-color: #8f939c;
		border-width: 1px;
		border-style: solid;
		border-color: #8f939c;
		margin-right: 10px;
	}
	.btns view.surebangdin{
		background-color: #F6C416;
		border-color: #F6C416;
		color: #000;
	}
	.btns{
		text-align: right;
	}
	.codeslide{
		display: flex;
		align-items: flex-end;
		align-items: center;
		justify-content: space-between;
		overflow: hidden;
		margin-top: 10px;
		
	}
	.codeslide view{
		margin-right: 10px;
	}
	.phonecode{
		width:72%;
	}
	.box{
		width: 84%;
		position: absolute;
		bottom: 30%;
		left: 3%;
		z-index: 5;
		background-color: #fff;
		padding: 10% 5%;
		border-radius: 6px;
	}
	.phonebangdin{
		font-size: 16px;
	}
	.baoguo_guize {
	    background: rgba(0, 0, 0, 0.5);
	    width: 100%;
	    height: 100%;
	    position: fixed;
	    top: 0;
	    left: 0;
	    z-index: 100;
	    display: flex;
	    align-items: center;
	    justify-content: center;
	}
	.baoguo_guize_banner {
	    background: #fff;
	    padding: 20rpx 20rpx 0 20rpx;
	    margin: 30rpx;
	    border-radius: 8rpx;
		overflow: scroll;
		height: 60vh;
	}
	.baoguo_guize_cont {
	    font-size: 32rpx;
	    line-height: 45rpx;
	    margin-top: 20rpx;
	    color: #333;
	}
	.baoguo_guize_cont:first-child {
	    margin-top: 0;
	}
	.baoguo_guize_title {
	    font-size: 36rpx;
	    color: #333;
	    text-align: center;
	    margin-bottom: 30rpx;
	}
	
	.baoguo_guize_btns {
	    border-top: 1px solid #e8e8e8;
	    padding: 30rpx;
	    margin-top: 30rpx;
	}
	.baoguo_guize_btns_txt {
	    font-size: 35rpx;
	    text-align: center;
	}
	.baoguo_guize_list {
	    height: 700rpx;
	    overflow-y: auto;
	}
	rich-text{font-size: 28rpx;color: #333333;line-height: 50rpx;}
page{
	background-color: #fff;
}
.agree{
	padding: 20px 0;
	font-size: 14px;
	color: #444;
}
.agree text{
	color:#F6C416;
}
.logotwo{
	display: flex;
	align-items: center;
	justify-content: space-evenly;
	margin-top: 40px;
}
.logotwo view{
	text-align: center;
	font-size: 12px;
	color: #666;
}
.logotwo image{
	width:40px;
	display: block;
	height: 40px;
	margin:0 auto 6px;
}
.smallgray{
	font-size: 12px;
	color:#666;
	padding: 10px 0 20px;
	text-align: center;
}
.logintitle{
	color: rgba(0, 0, 0, .8);
	margin: 0;
	font-size: 18px;
	padding: 20px 0;
	text-align: center;
	font-weight: 700;
}
.logo{
	width: 48px;
	height: 48px;
	display: block;
	margin:20px auto 10px;
}
.img_small{
	text-align: center;
	font-size: 14px;
	color: #666;
}

.input{
	border: 0.104167rem solid rgba(255,255,255,0);
	height: 35px;
	padding:3px 20px!important;
	overflow: hidden;
	background: rgba(240,240,240,1);
	transition: border 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
	border-radius: 0.920139rem;
	margin-top: 30px;
}
.code{
	width: 60%;
}
.inputword{
	width: 89%;
	margin:20px auto;
}
.code{
	width: 60% !important;
}
.flex{
	display: flex;
	align-items: flex-end;
	align-items: center;
	justify-content: space-between;
	padding:3px 20px!important;
	height: 35px;
	overflow: hidden;
	background: rgba(240,240,240,1);
	border-radius: 0.920139rem;
	margin-top: 10px;
}
.login{
    width: 100%;
    font-size: 17px;
    background: linear-gradient(180deg, #3375ff 0%, #1a65ff 100%);
    border-radius: 27px;
    padding: 11px 0;
    text-align: center;
    font-weight: 400;
    color: #ffffff;
	margin-top: 20px;
}
</style>
