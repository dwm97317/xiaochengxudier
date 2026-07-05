<template>
	<view class="address-form-page">
		<view class="header header_wi address-form-header" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="address-form-nav">
					<view class="address-form-nav__back" @tap="jumpzuo">
						<image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image>
					</view>
					<view class="address-form-nav__center">
						<view class="address-form-nav__title">{{ type == 0 ? $t('common.添加地址') : $t('common.修改地址') }}</view>
						<view class="address-form-nav__desc">{{ $t('common.请准确填写地址，便于取件与寄送联络') }}</view>
					</view>
					<view class="address-form-nav__spacer"></view>
				</view>
			</view>
			<view class="address-form-header__ghost">s</view>
		</view>

		<view class="address-form-body" :style="'padding-top:' + (navH + 60) + 'px;'">
			<view class="address-form-card">
				<view class="address-form-card__title">{{ $t('common.地址类型') }}</view>
				<view class="address-type-tabs">
					<view class="address-type-tab" @tap="goReceiveAddressForm">
						<text class="address-type-tab__icon address-type-tab__icon--muted">S</text>
						<text>{{ $t('common.收件地址') }}</text>
					</view>
					<view class="address-type-tab address-type-tab--active">
						<text class="address-type-tab__icon">J</text>
						<text>{{ $t('common.寄件地址') }}</text>
					</view>
				</view>
			</view>

			<view class="address-form-card address-form-card--quick">
				<view class="address-quick">
					<view class="address-quick__main">
						<view class="address-quick__title">{{ $t('common.地址解析') }}</view>
						<input
							class="address-quick__input"
							type="text"
							:value="aiRawText"
							:placeholder="$t('common.请输入或粘贴完整地址文本')"
							@input="aiRawTextFun"
						/>
						<view class="address-quick__actions">
							<view class="address-quick__button" @tap="readClipboardText">{{ $t('common.读取剪贴板') }}</view>
							<view class="address-quick__button address-quick__button--primary" @tap="parseAiAddress">{{ $t('common.智能解析') }}</view>
						</view>
					</view>
					<view class="address-quick__divider"></view>
					<view class="address-quick__side" @tap="pickLocationAddress">
						<view class="address-quick__loc-icon"></view>
						<view class="address-quick__loc-text">{{ $t('common.当前定位') }}</view>
					</view>
				</view>
			</view>

			<view class="address-form-card address-form-fields">
				<view class="address-form-section">
					<view class="address-form-row address-form-row--stack" @tap="guojiatz">
						<view class="address-form-label">{{ $t('common.国家/地区') }}</view>
						<view class="address-picker">
							<view class="address-picker__value">{{ guojianame }}</view>
							<image class="address-picker__arrow" :src="imgUrl + '/dzx_img25.png'"></image>
						</view>
					</view>

					<view class="address-form-row">
						<view class="address-form-label">{{ $t('common.联系人') }} <text class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请填写寄件人')" :value="username" @input="usernameFun" />
					</view>

					<view v-if="address_setting.is_tel_code == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.电话区号') }} <text class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入电话区号')" :value="telcode" @input="telcodeFun" />
					</view>

					<view class="address-form-row">
						<view class="address-form-label">{{ $t('common.手机号') }} <text class="address-required">*</text></view>
						<input class="address-form-input" type="number" :placeholder="$t('common.请填写联系电话')" :value="userphones" @input="userphonesFun" />
					</view>
				</view>

				<view class="address-form-section">
					<view v-if="address_setting.is_province == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.州/省') }} <text class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请填写州/省')" :value="usersheng" @input="usershengFun" />
					</view>

					<view v-if="address_setting.is_city == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.城市') }} <text class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入城市')" :value="userchengshi" @input="userchengshiFun" />
					</view>

					<view v-if="address_setting.is_region == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.区') }} <text class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入区')" :value="district" @input="districtFun" />
					</view>

					<view v-if="address_setting.is_street == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.街道/乡镇') }} <text v-if="isRequired('is_street')" class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入街道')" :value="userstree" @input="userstreeFun" />
					</view>

					<view v-if="address_setting.is_detail == 1" class="address-form-row address-form-row--textarea">
						<view class="address-form-label">{{ $t('common.详细地址') }} <text class="address-required">*</text></view>
						<view class="address-form-textarea-wrap">
							<textarea
								class="address-form-textarea"
								@input="useraddressFun"
								:value="useraddress"
								:placeholder="$t('common.请输入详细地址')"
								maxlength="200"
							></textarea>
							<view class="address-form-counter">{{ useraddress.length }}/200</view>
						</view>
					</view>

					<view v-if="address_setting.is_door == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.门牌号/房号') }} <text v-if="isRequired('is_door')" class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入门牌号')" :value="userdoor" @input="userdoorFun" />
					</view>
				</view>

				<view class="address-form-section">
					<view v-if="address_setting.is_clearancecode == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.通关代码') }} <text v-if="isRequired('is_clearancecode')" class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请填写个人通关代码')" :value="clearancecode" @input="clearancecodeFun" />
					</view>

					<view v-if="address_setting.is_identitycard == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.身份证号') }} <text v-if="isRequired('is_identitycard')" class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请填写身份证号')" :value="identitycard" @input="identitycardFun" />
					</view>

					<view v-if="address_setting.is_code == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.邮政编码') }} <text v-if="isRequired('is_code')" class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入邮编')" :value="usercode" @input="usercodeFun" />
					</view>

					<view v-if="address_setting.is_email == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.邮箱') }} <text v-if="isRequired('is_email')" class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入您的邮箱')" :value="useremils" @input="useremilsFun" />
					</view>

					<view v-if="address_setting.is_usermark == 1" class="address-form-row">
						<view class="address-form-label">{{ $t('common.唛头') }} <text v-if="isRequired('is_usermark')" class="address-required">*</text></view>
						<input class="address-form-input" type="text" :placeholder="$t('common.请输入唛头')" :value="usermark" @input="usermarkFun" />
					</view>

					<view v-if="address_setting.is_remark == 1" class="address-form-row address-form-row--textarea">
						<view class="address-form-label">{{ $t('common.备注') }}</view>
						<view class="address-form-textarea-wrap">
							<textarea
								class="address-form-textarea address-form-textarea--small"
								:value="remarkText"
								@input="remarkFun"
								:placeholder="address_setting.remark || $t('common.请输入备注')"
								maxlength="100"
							></textarea>
							<view class="address-form-counter">{{ remarkText.length }}/100</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view class="address-form-footer">
			<view class="address-form-footer__ghost"></view>
			<view class="address-form-footer__actions">
				<view class="address-form-footer__button address-form-footer__button--secondary" @tap="jumpzuo">{{ $t('common.取消') }}</view>
				<view class="address-form-footer__button address-form-footer__button--primary" @tap="baocun" :data-id="type == 0 ? 0 : 1">
					{{ type == 0 ? $t('common.保存地址') : $t('common.修改地址') }}
				</view>
			</view>
		</view>
	</view>
</template>

<script>
const app = getApp();
let request = require('../../../../utils/require');

export default {
	data() {
		return {
			navH: app.globalData.navHeight,
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,
			address_setting: uni.getStorageSync('address_setting'),
			guojiaid: '',
			guojianame: this.$t('common.请选择国家'),
			username: '',
			userphone: '',
			telcode: '',
			userphones: '',
			usersheng: '',
			userchengshi: '',
			userstree: '',
			usermark: '',
			useraddress: '',
			identitycard: '',
			usercode: '',
			userdoor: '',
			district: '',
			clearancecode: '',
			useremils: '',
			remarkText: '',
			aiRawText: '',
			type: 0,
			arrlists: {},
			optionsid: ''
		};
	},
	onLoad(options) {
		this.type = options.type;
		this.optionsid = options.id;
		this.getCountryName();
		if (options.type == 1) {
			this.xiugaiurl();
		}
	},
	onShow() {
		const pages = getCurrentPages();
		const currPage = pages[pages.length - 1];
		if (currPage.guojiaid) {
			this.guojiaid = currPage.guojiaid;
			this.guojianame = currPage.guojianame;
		}
		this.addressFun();
	},
	methods: {
		isRequired(flag) {
			return this.address_setting && this.address_setting[flag] == 1;
		},
		goReceiveAddressForm() {
			uni.redirectTo({
				url: `/subPackage/pages/address/add_reciveaddress/add_reciveaddress?type=${this.type}${this.optionsid ? '&id=' + this.optionsid : ''}`
			});
		},
		addressFun() {
			const that = this;
			const data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					that.address_setting = res.data.data.userclient.address.sendaddress_setting;
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		},
		usernameFun(e) {
			this.username = e.detail.value;
		},
		clearancecodeFun(e) {
			this.clearancecode = e.detail.value;
		},
		identitycardFun(e) {
			this.identitycard = e.detail.value;
		},
		userphoneFun(e) {
			this.userphone = e.detail.value;
		},
		userphonesFun(e) {
			this.userphones = e.detail.value;
		},
		telcodeFun(e) {
			this.telcode = e.detail.value;
		},
		usershengFun(e) {
			this.usersheng = e.detail.value;
		},
		userchengshiFun(e) {
			this.userchengshi = e.detail.value;
		},
		districtFun(e) {
			this.district = e.detail.value;
		},
		userstreeFun(e) {
			this.userstree = e.detail.value;
		},
		usermarkFun(e) {
			this.usermark = e.detail.value;
		},
		useraddressFun(e) {
			this.useraddress = e.detail.value;
		},
		usercodeFun(e) {
			this.usercode = e.detail.value;
		},
		userdoorFun(e) {
			this.userdoor = e.detail.value;
		},
		useremilsFun(e) {
			this.useremils = e.detail.value;
		},
		aiRawTextFun(e) {
			this.aiRawText = e.detail.value;
		},
		remarkFun(e) {
			this.remarkText = e.detail.value;
		},
		readClipboardText() {
			uni.getClipboardData({
				success: (res) => {
					this.aiRawText = res.data || '';
					if (!this.aiRawText) {
						uni.showToast({
							title: this.$t('common.剪贴板暂无内容'),
							icon: 'none'
						});
						return;
					}
					uni.showToast({
						title: this.$t('common.已读取剪贴板'),
						icon: 'success'
					});
				},
				fail: () => {
					uni.showToast({
						title: this.$t('common.读取剪贴板失败'),
						icon: 'none'
					});
				}
			});
		},
		resolveCountryCode() {
			const countryName = this.guojianame || '';
			if (countryName.indexOf('泰') !== -1 || countryName.toUpperCase() === 'TH') {
				return 'TH';
			}
			return 'CN';
		},
		isDomesticCountryValue(countryValue) {
			const value = String(countryValue || '').trim().toLowerCase();
			if (!value) {
				return this.resolveCountryCode() === 'CN';
			}
			return value === 'cn' || value === '中国' || value === '国内' || value.indexOf('china') > -1;
		},
		fillAddressFields(payload) {
			const isDomestic = this.isDomesticCountryValue(payload.country || this.guojianame);
			if (payload.person) {
				this.username = payload.person;
			}
			if (payload.phonenum) {
				this.userphones = payload.phonenum;
			}
			if (payload.country) {
				this.guojianame = payload.country;
			}
			if (payload.province) {
				this.usersheng = payload.province;
			}
			if (payload.city) {
				this.userchengshi = payload.city;
			}
			if (payload.county || payload.district) {
				this.district = payload.county || payload.district;
			}
			if (payload.street) {
				this.userstree = payload.street;
			}
			if (payload.postal_code) {
				this.usercode = payload.postal_code;
			}
			const nextDetail = payload.detail || '';
			if (isDomestic && payload.street && this.address_setting.is_street != 1) {
				this.useraddress = [payload.street, nextDetail].filter(Boolean).join('');
				return;
			}
			if (nextDetail) {
				this.useraddress = nextDetail;
			} else if (isDomestic && payload.address && (!this.useraddress || this.useraddress.trim() == '')) {
				this.useraddress = payload.address;
			}
		},
		parseAiAddress() {
			if (!this.aiRawText || this.aiRawText.trim() == '') {
				uni.showToast({
					title: this.$t('common.请输入或粘贴地址文本'),
					icon: 'none'
				});
				return;
			}
			const data = {
				token: uni.getStorageSync('token'),
				text: this.aiRawText
			};
			request.post(`index.php?s=/api/address/addressAi&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					this.fillAddressFields(res.data.data || {});
					uni.showToast({
						title: this.$t('common.识别并填入成功'),
						icon: 'success'
					});
				} else {
					uni.showToast({
						title: res.data.msg || this.$t('common.地址解析失败'),
						icon: 'none'
					});
				}
			});
		},
		geocodeByCoords(latitude, longitude, fallbackName = '') {
			const data = {
				token: uni.getStorageSync('token'),
				lat: latitude,
				lng: longitude,
				country: this.resolveCountryCode()
			};
			request.post(`index.php?s=/api/address/geocoder&wxapp_id=` + uni.getStorageSync('web_id'), data).then((res) => {
				if (res.data.code == 1) {
					this.fillAddressFields(res.data.data || {});
					if (fallbackName && (!this.useraddress || this.useraddress.trim() == '')) {
						this.useraddress = fallbackName;
					}
					uni.showToast({
						title: this.$t('common.定位地址已回填'),
						icon: 'success'
					});
				} else {
					uni.showToast({
						title: res.data.msg || this.$t('common.定位解析失败'),
						icon: 'none'
					});
				}
			});
		},
		pickLocationAddress() {
			// #ifdef MP-WEIXIN
			uni.chooseLocation({
				success: (location) => {
					this.geocodeByCoords(location.latitude, location.longitude, location.name || '');
				},
				fail: () => {
					uni.showToast({
						title: this.$t('common.未选择位置'),
						icon: 'none'
					});
				}
			});
			// #endif
			// #ifdef H5
			if (typeof navigator === 'undefined' || !navigator.geolocation) {
				uni.showToast({
					title: this.$t('common.当前环境不支持定位'),
					icon: 'none'
				});
				return;
			}
			uni.showLoading({
				title: this.$t('common.定位中...')
			});
			navigator.geolocation.getCurrentPosition(
				(position) => {
					uni.hideLoading();
					const coords = position && position.coords ? position.coords : {};
					this.geocodeByCoords(coords.latitude, coords.longitude);
				},
				() => {
					uni.hideLoading();
					uni.showToast({
						title: this.$t('common.定位失败，请检查定位权限'),
						icon: 'none'
					});
				},
				{
					enableHighAccuracy: true,
					timeout: 12000,
					maximumAge: 60000
				}
			);
			// #endif
		},
		getCountryName() {
			const that = this;
			const data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/package/getCountryName&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					const model = res.data.data;
					if (model) {
						this.guojiaid = model.country_id;
						this.guojianame = model.country;
					} else if (uni.getStorageSync('country')) {
						this.guojiaid = uni.getStorageSync('country')['id'];
						this.guojianame = uni.getStorageSync('country')['title'];
					}
				}
			});
		},
		validateBase(data) {
			if (this.guojianame == this.$t('common.请选择国家') || this.guojianame == '') {
				uni.showToast({
					title: this.$t('common.请选择国家'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_province == 1 && (!this.usersheng || this.usersheng.trim() == '')) {
				uni.showToast({
					title: this.$t('common.省/州必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_city == 1 && (!this.userchengshi || this.userchengshi.trim() == '')) {
				uni.showToast({
					title: this.$t('common.城市必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_region == 1 && (!this.district || this.district.trim() == '')) {
				uni.showToast({
					title: this.$t('common.区必填'),
					icon: 'none'
				});
				return false;
			}
			if (!data.phone || String(data.phone).trim() == '') {
				uni.showToast({
					title: this.$t('common.手机号必填'),
					icon: 'none'
				});
				return false;
			}
			if (!data.name || String(data.name).trim() == '') {
				uni.showToast({
					title: this.$t('common.寄件人必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_clearancecode == 1 && (!data.clearancecode || String(data.clearancecode).trim() == '')) {
				uni.showToast({
					title: this.$t('common.通关代码必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_street == 1 && (!data.userstree || String(data.userstree).trim() == '')) {
				uni.showToast({
					title: this.$t('common.街道必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_door == 1 && (!data.door || String(data.door).trim() == '')) {
				uni.showToast({
					title: this.$t('common.门牌号必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_code == 1 && (!data.code || String(data.code).trim() == '')) {
				uni.showToast({
					title: this.$t('common.邮编必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_email == 1 && (!data.email || String(data.email).trim() == '')) {
				uni.showToast({
					title: this.$t('common.邮箱必填'),
					icon: 'none'
				});
				return false;
			}
			if (this.address_setting.is_usermark == 1 && (!data.usermark || String(data.usermark).trim() == '')) {
				uni.showToast({
					title: this.$t('common.唛头必填'),
					icon: 'none'
				});
				return false;
			}
			return true;
		},
		baocun(e) {
			const that = this;
			const strings = that.guojianame + ',' + that.usersheng + ',' + that.userchengshi;
			if (e.currentTarget.dataset.id == 0) {
				const data = {
					phone: that.userphones,
					country_id: that.guojiaid,
					telcode: that.telcode,
					identitycard: that.identitycard,
					name: that.username,
					clearancecode: that.clearancecode,
					detail: that.useraddress,
					region: strings,
					district: that.district,
					door: that.userdoor,
					userstree: that.userstree,
					code: that.usercode,
					email: that.useremils,
					usermark: that.usermark,
					remark: that.remarkText,
					addressty: 1,
					token: uni.getStorageSync('token')
				};
				if (!that.validateBase(data)) {
					return;
				}
				request.post(`index.php?s=/api/address/add&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						uni.showToast({
							title: res.data.data
						});
						setTimeout(() => {
							uni.navigateBack({
								delta: 0
							});
						}, 1000);
					} else {
						uni.showToast({
							title: res.data.msg,
							icon: 'none'
						});
					}
				});
			} else {
				const data = {
					phone: that.userphones,
					telcode: that.telcode,
					name: that.username,
					identitycard: that.identitycard,
					clearancecode: that.clearancecode,
					detail: that.useraddress,
					country_id: that.guojiaid,
					region: strings,
					district: that.district,
					door: that.userdoor,
					userstree: that.userstree,
					code: that.usercode,
					email: that.useremils,
					usermark: that.usermark,
					remark: that.remarkText,
					token: uni.getStorageSync('token'),
					address_id: that.optionsid
				};
				if (!that.validateBase(data)) {
					return;
				}
				request.post(`index.php?s=/api/address/edit&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
					if (res.data.code == 1) {
						uni.showToast({
							title: res.data.data
						});
						setTimeout(() => {
							uni.navigateBack({
								delta: 0
							});
						}, 1000);
					} else {
						uni.showToast({
							title: res.data.msg,
							icon: 'none'
						});
					}
				});
			}
		},
		jumpzuo() {
			uni.navigateBack();
		},
		guojiatz() {
			uni.navigateTo({
				url: '/pages/indexs/baoguoyg_guojia/baoguoyg_guojia'
			});
		},
		xiugaiurl() {
			const that = this;
			const data = {
				token: uni.getStorageSync('token'),
				address_id: that.optionsid
			};
			request.post(`index.php?s=/api/address/detail&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					const xinxi = res.data.data.detail;
					that.username = xinxi.name;
					that.userphones = xinxi.phone;
					that.usersheng = xinxi.province;
					that.userchengshi = xinxi.city;
					that.userstree = xinxi.street;
					that.useraddress = xinxi.detail;
					that.clearancecode = xinxi.clearancecode;
					that.identitycard = xinxi.identitycard;
					that.telcode = xinxi.tel_code || xinxi.telcode;
					that.district = xinxi.district || xinxi.region;
					that.usercode = xinxi.code;
					that.userdoor = xinxi.door;
					that.useremils = xinxi.email;
					that.usermark = xinxi.usermark;
					that.remarkText = xinxi.remark || '';
					that.guojianame = xinxi.country;
					that.guojiaid = xinxi.country_id || that.guojiaid;
				}
			});
		}
	}
};
</script>
<style>
@import './add_sendaddress.css';
</style>
