<template>
	<view>
		<view class="logintitle">验证码登录</view> 
		<image :src="imgUrl+'icon2.png'" mode="aspectFit" class="logo"></image>
		<view class="img_small">
			<!-- 大快头集运 -->
		</view>
		<view class="inputword">
			<view class="flex">
				<view @click="pickerShow = true" style="width: 65px; border-right: 1px solid #d9d9d9;">
						+{{searchForm.searchMatterEnumCode}}
						<u-picker 
						:defaultIndex="defaultIndex" 
						itemHeight="100" 
						:columns="columns" 
						:showToolbar="true" 
						title="手机号前缀"  
						@confirm="pickerConfirm" 
						:show="pickerShow" 
						:closeOnClickOverlay="true"
						@cancel="pickerShow = false" 
						keyName="ename" placeholder="请输入手机号"></u-picker>
				</view>
				<view class="phonecode">
					<u--input border="none" v-model="phone" class=""  placeholder="请输入手机号" ></u--input>
				</view>
			</view>
				<view class="flex">
					<u--input v-model="code" class="code" placeholder="请输入验证码"
						border="none"></u--input>
						<view v-if="!smsState" @click="getCode(phone)">获取验证码</view>
						<text v-else class="un-activate">重新发送({{ times }})秒</text>
				</view>
				<view class="login" @click="login(phone,code)">登录</view>
				<view class="agree">
					<checkbox color="#F6C416" :checked="checkagree" style="transform:scale(0.7)" />
					我已同意<text @click='guizeshows'>『用户隐私协议』</text>
				</view>
				<view class="smallgray" @click="zhuce">没有账号,快速注册</view> 
				<view class="logotwo">
					<view @click="loginChange"> 
						<image src="../../../../static/pages/images/wxlogin.png" mode="aspectFit"></image>
						<text>微信登录</text>
					</view>
					<view style="margin-left: 50px;" @click="phonelogin">
						<image src="../../../../static/pages/images/account.png" mode="aspectFit"></image>
						<text>手机号密码登录</text>
					</view>
				</view>
		</view>
		
		<view class="baoguo_guize" v-if="guizeshow">
		    <view class="baoguo_guize_banner">
		        <view class="baoguo_guize_title">《{{ guizes.article_title }}》</view>
				<view class="">
					<rich-text :nodes="article_content"></rich-text>
				</view>
		        <view class="baoguo_guize_btns" @tap="isguizeshows">
		            <view class="baoguo_guize_btns_txt">我知道了</view>
		        </view>
		    </view>
		</view>
		
		<view class="bangdindixlog" v-if="checkbindphone">
			<view class="box">
				<view class="phonebangdin">绑定手机号</view>
				<view class="codebangdindixlog" >
					<view @click="pickerShow = true" style="width: 65px; border-right: 1px solid #d9d9d9;">
							+{{searchForm.searchMatterEnumCode}}
							<u-picker 
							:defaultIndex="defaultIndex" 
							itemHeight="100" 
							:columns="columns" 
							:showToolbar="true" 
							title="手机号前缀"  
							@confirm="pickerConfirm" 
							:show="pickerShow" 
							:closeOnClickOverlay="true"
							@cancel="pickerShow = false" 
							keyName="ename" placeholder="请输入手机号"></u-picker>
					</view>
					<view class="phonecode">
						<u--input border="none" v-model="bangdinphone" class=""  placeholder="请输入手机号" ></u--input>
					</view>
				</view>
				<view class="codebangdindixlog codeslide" >
					<u--input v-model="code"  class="code" placeholder="请输入验证码"
						></u--input>
						<view v-if="!smsState" @click="getbangdinCode(bangdinphone)">获取验证码</view>
						<text v-else class="un-activate">重新发送({{ times }})秒</text>
				</view>
				<view class="btns">
					<view class="cancel" @click="checkbindphone = false,bangdinphone = ''">取消</view>
					<view class="surebangdin" @click="bindphone(bangdinphone)">绑定</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	const app = getApp();
	const times = 60;
	let request = require('../../../../utils/require');
	export default {
		data() {
			return {
				imgUrl:app.globalData.imgUrl,
				checkbindphone:false,
				bangdincode:'',
				guizeshow: false,
				phone:null,
				code:null,
				smsState: false,
				// 倒计时
				times:60,
				checkagree:false,
				article_content: '',
				guizes: {
				    article_title: ''
				},
				columns:[],
				pickerShow:false,
				bangdinphone:'',
				searchForm:{
					searchMatterEnumCode:852,
					searchMatterEnumName:'HongKong'
				},
				checkbindphone:false,
				defaultIndex:[0],
			}
		},
		mounted() {
			this.guize();
			this.getCountryQianZhui();
		},
		methods: {
			//登录/注册
			loginChange(){
				let that = this;
				uni.login({
					"provider": "weixin",
					"onlyAuthorize": true, // 微信登录仅请求授权认证
					success: (res) => {
						 console.log((res))
						 var data = {
						  code: res.code,
						  tel_code:this.searchForm.searchMatterEnumCode
						 };
						 console.log(data)
						 request.post(`index.php?s=/api/user/loginwx&wxapp_id=` + uni.getStorageSync('web_id'), data).then(result => {
							if(result.data.code==1){
								 uni.setStorageSync('token', result.data.data.token);
								 that.gerenxinxi();
							}else{
								uni.showToast({
									title: '授权失败',
									icon: 'none',
									duration: 2000
								});
								return false 
							}
						 });
				    }
				}); //获取用户登录信息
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
						    title: '登录成功',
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
			bindphone(e){
				let that = this
				// var reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
				if(!e){
					uni.showToast({
					    title: '请输入手机号',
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
					url:'../zhuce/zhuce'
				})
			},
			phonelogin(){
				uni.navigateTo({
					url:'../login'
				})
			},
			pickerConfirm(e) {
			   // 点击确定
			   console.log("点击确定", e);
			   if (e.value.length) {
			     this.searchForm.searchMatterEnumCode = e.value[0].areanum;
			     this.searchForm.searchMatterEnumName = e.value[0].cname;
			   }
			   this.pickerShow = false;
			 },	
			 getCountryQianZhui() {
			 	var that = this;
			 	var data = {
			 		// token: uni.getStorageSync('token')
			 	};
			 	request.get(`index.php?s=/api/page/getCountryQianZhui&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
			 		if (res.data.code == 1) {
			 			this.columns = res.data.data;
			 			// this.pickerShow = true;
			 		}
			 	});
			 },
			login(p,c){
				let data = {
					mobile:this.phone,
					smsCode:this.code,
					
				}
				request.post(`index.php?s=api/passport/login&wxapp_id=` + uni.getStorageSync('web_id'),data).then((res) => {
				    if (res.data.code == 1) {
				        uni.setStorageSync('token', res.data.data.token);
						uni.showToast({
						    title: '登录成功',
						    icon: 'success',
						    duration: 2000
						});
						setTimeout(function(){
							uni.switchTab({
								url:'/pages/mine/mine'
							})
						},1000)
				    }else{
						uni.showToast({
						    title: res.data.msg,
						    icon: 'none',
						    duration: 2000
						});
					}
				});
			},
			getbangdinCode(){
				// var reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
				if(!this.bangdinphone){
					uni.showToast({
					    title: '请输入手机号',
					    icon: 'none',
					    duration: 2000
					});
					return false
				}
				// if(!reg_tel.test(this.bangdinphone)){
				// 	uni.showToast({
				// 	    title: '手机号格式错误',
				// 	    icon: 'none',
				// 	    duration: 2000
				// 	});
				// 	return false
				// }
				let data = {
					form:{
						mobile:this.bangdinphone,
						tel_code:this.searchForm.searchMatterEnumCode,
						type:40
					}
				}
			
				console.log(data)
				request.post(`index.php?s=/api/captcha/sendSmsCaptcha&wxapp_id=` + uni.getStorageSync('web_id'),data).then((res) => {
				    if (res.data.code == 1) {
				        this.timer();
				    }
				});
			},
			getCode(){
				// var reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
				if(!this.phone){
					uni.showToast({
					    title: '请输入手机号',
					    icon: 'none',
					    duration: 2000
					});
					return false
				}
				// if(!reg_tel.test(this.phone)){
				// 	uni.showToast({
				// 	    title: '手机号格式错误',
				// 	    icon: 'none',
				// 	    duration: 2000
				// 	});
				// 	return false
				// }
				let data = {
					form:{
						mobile:this.phone,
						tel_code:this.searchForm.searchMatterEnumCode,
						type:20
					}
				}
				
				request.post(`index.php?s=/api/captcha/sendSmsCaptcha&wxapp_id=` + uni.getStorageSync('web_id'),data).then((res) => {
				    if (res.data.code == 1) {
						console.log(data)
				        this.timer();
				    }else{
						uni.showToast({
						    title: res.data.msg,
						    icon: 'none',
						    duration: 2000
						});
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
			jump(e){
				uni.navigateTo({
					url:e
				})
			},
			isguizeshows() {
				this.guizeshow = false
			},
			
			guizeshows() {
				this.guizeshow = true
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
	.phonecode{
		width:72%;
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
	.box{
		width: 84%;
		position:absolute;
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
page{
	background-color: #fff;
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
	justify-content: center;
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
	border: 0.104167rem solid rgba(255,255,255,1);
	height: 35px;
	padding:3px 20px!important;
	overflow: hidden;
	background: rgba(240,240,240,1);
	transition: border 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
	border-radius: 0.920139rem;
	margin-top: 30px;
}

.inputword{
	width: 89%;
	margin:20px auto;
}
.code{
	width: 60%;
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
	/* width: 370px; */
	height: 44px;
	margin: 0 auto;
	margin-top: 25px;
	text-align: center;
	line-height: 44px;
	background: #F6C416;
	border-radius: 106px 106px 106px 106px;
	opacity: 1;
}
</style>
