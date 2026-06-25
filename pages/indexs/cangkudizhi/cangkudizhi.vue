<template>
	<view class="warehouse-detail-page">
		<view class="header header_wi warehouse-detail-header" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3 warehouse-detail-nav">
					<view class="index_wenben_img" @tap="jumpzuo">
						<image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image>
					</view>
					<view class="index_wenben warehouse-detail-nav-title">{{ getItemLabel(cangkudetails, 'address', '仓库地址详情') }}</view>
					<view class="warehouse-detail-help" @tap="openCourse">?</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>

		<view class="warehouse-detail-content" :style="'padding-top:' + (navH + 60) + 'px;'">
			<view class="warehouse-summary-card">
				<view class="warehouse-summary-top">
						<view>
							<view class="warehouse-summary-title">{{ cangkudetails.shop_name || '仓库地址' }}</view>
							<view class="warehouse-summary-subtitle">{{ cangkudetails.summary || regionText || 'Warehouse Hub' }}</view>
						</view>
					<view class="warehouse-summary-status">{{ getItemLabel(cangkudetails, 'important_notice', '正常收货') }}</view>
				</view>
				<view class="warehouse-summary-tags">
					<text class="warehouse-summary-tag warehouse-summary-tag-primary">{{ getItemLabel(cangkudetails, 'linkman', '支持预报') }}</text>
					<text class="warehouse-summary-tag warehouse-summary-tag-soft">{{ getItemLabel(cangkudetails, 'address', '可复制地址') }}</text>
					<text class="warehouse-summary-tag warehouse-summary-tag-soft" v-if="cangkudetails.post">{{ getItemLabel(cangkudetails, 'post', '邮编完整') }}</text>
				</view>
				<view class="warehouse-summary-tip">
					<view class="warehouse-summary-tip-dot"></view>
					<text>{{ cangkudetails.important_notice || '下单收件信息请与此页面保持一致，备注栏请填写专属唛头，避免包裹入库异常。' }}</text>
				</view>
			</view>

			<view class="warehouse-copy-card">
				<view class="warehouse-block-title">{{ getItemLabel(cangkudetails, 'address', '完整收货信息') }}</view>
				<view class="warehouse-copy-list">
					<view class="warehouse-copy-row" v-if="cangkudetails.linkman">
						<text class="warehouse-copy-label">{{ getItemLabel(cangkudetails, 'linkman', $t('common.收件人')) }}</text>
						<view class="warehouse-copy-value">
							<text>{{ cangkudetails.linkman }}</text>
							<view class="warehouse-copy-mini" @tap="fuzhi" :data-name="cangkudetails.linkman">{{ getCopyText('复制') }}</view>
						</view>
					</view>
					<view class="warehouse-copy-row">
						<text class="warehouse-copy-label">{{ getItemLabel(cangkudetails, 'phone', $t('common.手机号码')) }}</text>
						<view class="warehouse-copy-value">
							<text>{{ cangkudetails.phone || '--' }}</text>
							<view class="warehouse-copy-mini" @tap="fuzhi" :data-name="cangkudetails.phone">{{ getCopyText('复制') }}</view>
						</view>
					</view>
					<view class="warehouse-copy-row">
						<text class="warehouse-copy-label">{{ getItemLabel(cangkudetails, 'address', $t('common.收件地址')) }}</text>
						<view class="warehouse-copy-value warehouse-copy-value-block">
							<text>{{ addressText }}</text>
							<view class="warehouse-copy-mini" @tap="fuzhi" :data-name="addressText">{{ getCopyText('复制') }}</view>
						</view>
					</view>
					<view class="warehouse-copy-row" v-if="cangkudetails.post">
						<text class="warehouse-copy-label">{{ getItemLabel(cangkudetails, 'post', $t('common.邮编')) }}</text>
						<view class="warehouse-copy-value">
							<text>{{ cangkudetails.post }}</text>
							<view class="warehouse-copy-mini" @tap="fuzhi" :data-name="cangkudetails.post">{{ getCopyText('复制') }}</view>
						</view>
					</view>
				</view>
				<view class="warehouse-copy-all" @tap="fuzhi" :data-name="wenben">{{ getCopyText('一键复制完整收货信息') }}</view>
			</view>

			<view class="warehouse-guide-card">
				<view class="warehouse-block-title">{{ getCopyText('操作指引') }}</view>
				<view class="warehouse-guide-list">
					<view class="warehouse-guide-row" v-for="(guide, index) in guideList" :key="index">
						<view class="warehouse-guide-number">{{ index + 1 }}</view>
						<view class="warehouse-guide-body">
							<view class="warehouse-guide-row-title">{{ guide.title }}</view>
							<view class="warehouse-guide-row-text">{{ guide.remark }}</view>
						</view>
					</view>
				</view>
			</view>

			<view class="warehouse-faq-card">
				<view class="warehouse-block-title">{{ getCopyText('温馨提醒') }}</view>
				<view class="warehouse-faq-tip">
					<text>{{ getItemLabel(cangkudetails, 'linkman', '1. 购物平台姓名、电话、地址请与本页保持一致。') }}</text>
					<text>{{ getItemLabel(cangkudetails, 'phone', '2. 备注栏务必填写唛头，便于仓库快速识别包裹。') }}</text>
					<text>{{ getItemLabel(cangkudetails, 'address', '3. 如平台限制字符长度，优先保留姓名和唛头信息。') }}</text>
				</view>
				<view class="warehouse-faq-actions">
					<view class="warehouse-faq-action" @tap="openCourse">
						<text>{{ getCopyText('查看新手教程') }}</text>
						<text class="warehouse-faq-arrow">></text>
					</view>
					<view class="warehouse-faq-action" @tap="callService">
						<text>{{ getCopyText('联系专属客服') }}</text>
						<text class="warehouse-faq-arrow">></text>
					</view>
				</view>
			</view>
		</view>

		<view class="warehouse-detail-footer">
			<view class="warehouse-detail-footer-btn warehouse-detail-footer-btn-primary" @tap="fuzhi" :data-name="wenben">一键复制</view>
			<view class="warehouse-detail-footer-btn warehouse-detail-footer-btn-secondary" @tap="callService">联系客服</view>
		</view>

		<view class="warehouse-detail-toast" v-if="toastVisible">{{ toastText }}</view>
	</view>
</template>

<script>
const app = getApp();
let request = require('../../../utils/require');

export default {
	data() {
		return {
			navH: app.globalData.navHeight,
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,
			cangkudetails: {
				shop_name: '',
				phone: '',
				linkman: '',
				region: {
					province: '',
					city: '',
					region: ''
				},
				address: '',
				post: ''
			},
			wenben: '',
			optionsid: '',
			newuserprocess: {},
			servicePhone: uni.getStorageSync('service_phone') || '',
			toastVisible: false,
			toastText: '',
			toastTimer: null
		};
	},
	computed: {
		addressText() {
			var region = this.cangkudetails.region || {};
			return [region.province || '', region.city || '', region.region || '', this.cangkudetails.address || ''].join('');
		},
		regionText() {
			var region = this.cangkudetails.region || {};
			return region.city || region.province || '';
		},
		guideList() {
			var process = this.newuserprocess || {};
			return [
				{ title: process.first_title, remark: process.first_remark },
				{ title: process.second_title, remark: process.second_remark },
				{ title: process.third_title, remark: process.third_remark },
				{ title: process.fourth_title, remark: process.fourth_remark }
			].filter(item => item.title || item.remark);
		}
	},
	onLoad(options) {
		this.optionsid = options.id;
		this.cangkuxq();
	},
	onShow() {
		this.settingFun();
		this.servicePhone = uni.getStorageSync('service_phone') || '';
	},
	beforeDestroy() {
		if (this.toastTimer) {
			clearTimeout(this.toastTimer);
		}
	},
	methods: {
		getItemLabel(item, key, fallback) {
			if (!item) {
				return fallback;
			}
			return item['translation_' + key] || fallback;
		},
		getCopyText(fallback) {
			return fallback;
		},
		showToast(text) {
			this.toastText = text;
			this.toastVisible = true;
			if (this.toastTimer) {
				clearTimeout(this.toastTimer);
			}
			this.toastTimer = setTimeout(() => {
				this.toastVisible = false;
			}, 1800);
		},
		settingFun() {
			var data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					this.newuserprocess = res.data.data.userclient.newuserprocess || {};
					this.servicePhone = res.data.data.values.service_phone || '';
					uni.setStorageSync('service_phone', this.servicePhone);
					uni.setStorageSync('setting', res.data.data.values);
					uni.setStorageSync('paytype', res.data.data.paytype);
					uni.setStorageSync('copyright', res.data.data.copyright);
					uni.setStorageSync('userclient', res.data.data.userclient);
					uni.setStorageSync('weight_mode', res.data.data.values.weight_mode);
					uni.setStorageSync('price_mode', res.data.data.values.price_mode);
					uni.setStorageSync('appname', res.data.data.values.name);
					uni.setStorageSync('is_packagestation', res.data.data.values.is_packagestation);
					uni.setStorageSync('is_categorysearch', res.data.data.values.is_categorysearch);
					uni.setStorageSync('address_setting', res.data.data.values.address_setting);
					uni.setStorageSync('menu_type', res.data.data.values.menu_type);
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		},
		fuzhi(e) {
			var text = e.currentTarget.dataset.name;
			if (!text) {
				uni.showToast({
					title: this.getCopyText('暂无可复制内容'),
					icon: 'none'
				});
				return;
			}
			uni.setClipboardData({
				data: text,
				success: () => {
					this.showToast(this.$t('common.复制成功'));
				}
			});
		},
		cangkuxq() {
			var data = {
				id: this.optionsid,
				token: uni.getStorageSync('token')
			};
			if (uni.getStorageSync('usermark')) {
				data.usermark = uni.getStorageSync('usermark').mark;
			}
			request.get(`index.php?s=/api/page/storageDetails&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					var detail = res.data.data || {};
					this.cangkudetails = detail;
					this.wenben = [
						detail.linkman || '',
						detail.phone || '',
						(detail.region ? detail.region.province : '') || '',
						(detail.region ? detail.region.city : '') || '',
						(detail.region ? detail.region.region : '') || '',
						detail.address || '',
						detail.post || ''
					]
						.filter(Boolean)
						.join(',');
				}
			});
		},
		callService() {
			var phone = this.servicePhone || uni.getStorageSync('service_phone');
			if (!phone) {
				uni.showToast({
					title: '暂无客服热线',
					icon: 'none'
				});
				return;
			}
			uni.makePhoneCall({
				phoneNumber: phone
			});
		},
		openCourse() {
			uni.navigateTo({
				url: '/pages/newusercourse'
			});
		},
		jumpzuo() {
			uni.navigateBack();
		}
	}
};
</script>

<style>
@import './cangkudizhi.css';
</style>
