<template>
	<view class="address-page">
		<view class="header header_wi address-header" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="address-nav">
					<view class="address-nav__back" @tap="jumpzuo">
						<image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image>
					</view>
					<view class="address-nav__title">{{ $t('common.地址管理') }}</view>
					<view class="address-nav__spacer"></view>
				</view>
			</view>
			<view class="address-header__ghost">s</view>
		</view>

		<view class="address-body" :style="'padding-top:' + (navH + 58) + 'px;'">
			<view class="address-hero">
				<view class="address-hero__title">{{ $t('common.地址管理') }}</view>
				<view class="address-hero__desc">{{ $t('common.管理寄件地址，方便上门取件和寄送') }}</view>
			</view>

			<view class="address-tabs">
				<view class="address-tab" @tap="goReceiveAddress">
					<text class="address-tab__icon address-tab__icon--muted">S</text>
					<text>{{ $t('common.收件地址') }}</text>
				</view>
				<view class="address-tab address-tab--active">
					<text class="address-tab__icon">J</text>
					<text>{{ $t('common.寄件地址') }}</text>
				</view>
			</view>

			<view class="address-notice">
				<text class="address-notice__icon">!</text>
				<text class="address-notice__text">{{ $t('common.寄件信息将用于物流联络与取件安排，请准确填写。') }}</text>
			</view>

			<view v-if="arrlist.length" class="address-list">
				<view
					v-for="(item, index) in arrlist"
					:key="index"
					class="address-card"
					@tap="xuanze"
					:data-id="item.address_id"
				>
					<view class="address-card__head">
						<view class="address-card__profile">
							<view class="address-card__avatar">{{ getNameInitial(item.name) }}</view>
							<view class="address-card__identity">
								<view class="address-card__name-row">
									<text class="address-card__name">{{ item.name || '--' }}</text>
									<view v-if="address_id == item.address_id" class="address-card__badge">{{ $t('common.默认') }}</view>
								</view>
								<view class="address-card__phone">{{ formatPhoneLine(item) }}</view>
							</view>
						</view>
						<view class="address-card__edit" @tap.stop.prevent="bianji" :data-id="item.address_id">{{ $t('common.编辑') }}</view>
					</view>

					<view class="address-card__location">
						<text class="address-card__dot"></text>
						<view class="address-card__address">
							<view class="address-card__region">{{ formatRegion(item) }}</view>
							<view class="address-card__detail">{{ formatDetail(item) }}</view>
						</view>
					</view>

					<view v-if="getMetaList(item).length" class="address-card__meta">
						<view v-for="(meta, metaIndex) in getMetaList(item)" :key="metaIndex" class="address-meta">
							<text class="address-meta__label">{{ meta.label }}</text>
							<text class="address-meta__value">{{ meta.value }}</text>
						</view>
					</view>

					<view class="address-card__actions">
						<view class="address-action" @tap.stop.prevent="bianji" :data-id="item.address_id">{{ $t('common.编辑') }}</view>
						<view class="address-action address-action--danger" @tap.stop.prevent="shanchu" :data-id="item.address_id">{{ $t('common.删除') }}</view>
						<view
							v-if="address_id != item.address_id"
							class="address-action address-action--primary"
							@tap.stop.prevent="setmoren"
							:data-id="item.address_id"
						>
							{{ $t('common.设为默认') }}
						</view>
						<view v-else class="address-action address-action--success">{{ $t('common.默认地址') }}</view>
					</view>
				</view>
			</view>

			<view v-else class="address-empty">
				<image class="address-empty__image" :src="imgUrl + '/dzx_img80.png'" mode="aspectFit"></image>
				<view class="address-empty__title">{{ $t('common.还没有保存地址') }}</view>
				<view class="address-empty__desc">{{ $t('common.添加常用寄件地址，预约取件或下单时可以直接选择。') }}</view>
				<view class="address-empty__button" @tap="goadddizhi">{{ $t('common.添加第一个地址') }}</view>
			</view>
		</view>

		<view class="address-footer">
			<view class="address-footer__button" @tap="goadddizhi">{{ $t('common.新增地址') }}</view>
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
			ischoose: 1,
			arrlist: [],
			type: '',
			address_id: '',
			cate: 's'
		};
	},
	onLoad(options) {
		this.type = options.type;
		this.cate = options.cate;
	},
	onShow() {
		this.addresslist();
	},
	methods: {
		getNameInitial(name) {
			if (!name) {
				return 'A';
			}
			return String(name).slice(0, 1);
		},
		formatPhoneLine(item) {
			const parts = [item.tel_code || item.telcode || '', item.phone || ''].filter(Boolean);
			return parts.join('   ');
		},
		formatRegion(item) {
			return [item.country, item.province, item.city, item.district, item.street].filter(Boolean).join(' · ');
		},
		formatDetail(item) {
			return [item.detail, item.door].filter(Boolean).join(' ');
		},
		getMetaList(item) {
			const metas = [];
			if (item.usermark) {
				metas.push({ label: this.$t('common.唛头'), value: item.usermark });
			}
			if (item.identitycard) {
				metas.push({ label: this.$t('common.身份证'), value: item.identitycard });
			}
			if (item.clearancecode) {
				metas.push({ label: this.$t('common.通关代码'), value: item.clearancecode });
			}
			if (item.code) {
				metas.push({ label: this.$t('common.邮编'), value: item.code });
			}
			return metas;
		},
		goReceiveAddress() {
			const query = [];
			if (this.type) {
				query.push(`type=${this.type}`);
			}
			if (this.cate) {
				query.push(`cate=${this.cate}`);
			}
			uni.redirectTo({
				url: `/subPackage/pages/address/reciveaddress/reciveaddress${query.length ? '?' + query.join('&') : ''}`
			});
		},
		shanchu(e) {
			const that = this;
			uni.showModal({
				title: that.$t('确认删除?'),
				success(res) {
					if (res.confirm) {
						const data = {
							token: uni.getStorageSync('token'),
							address_id: e.currentTarget.dataset.id
						};
						request.post(`index.php?s=/api/address/delete&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
							if (res.data.code == 1) {
								uni.showToast({
									title: res.data.data
								});
								setTimeout(() => {
									that.arrlist = [];
									that.addresslist();
								}, 1000);
							} else {
								uni.showToast({
									title: res.data.msg,
									icon: 'none'
								});
							}
						});
					}
				}
			});
		},
		setmoren(e) {
			const that = this;
			uni.showModal({
				title: that.$t('是否设置为默认地址?'),
				success(res) {
					if (res.confirm) {
						const data = {
							token: uni.getStorageSync('token'),
							address_id: e.currentTarget.dataset.id
						};
						request.post(`index.php?s=/api/address/setDefault&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
							if (res.data.code == 1) {
								uni.showToast({
									title: res.data.data
								});
								setTimeout(() => {
									that.arrlist = [];
									that.addresslist();
								}, 1000);
							} else {
								uni.showToast({
									title: res.data.msg,
									icon: 'none'
								});
							}
						});
					}
				}
			});
		},
		addresslist() {
			const that = this;
			const data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/address/getSendAddresslist&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					that.arrlist = res.data.data.list || [];
					that.address_id = res.data.data.default_id;
				}
			});
		},
		bianji(e) {
			uni.navigateTo({
				url: '/subPackage/pages/address/add_sendaddress/add_sendaddress?type=1&id=' + e.currentTarget.dataset.id
			});
		},
		goadddizhi() {
			uni.navigateTo({
				url: '/subPackage/pages/address/add_sendaddress/add_sendaddress?type=0'
			});
		},
		jumpzuo() {
			uni.navigateBack();
		},
		xuanze(e) {
			// #ifdef MP-WEIXIN
			if (this.type == 'xuanze') {
				const pages = getCurrentPages();
				const prevPage = pages[pages.length - 2];
				prevPage.data.address_id = e.currentTarget.dataset.id;
				prevPage.data.ischoose = 1;
				prevPage.data.cate = this.cate;
				uni.navigateBack({
					delta: 1
				});
			}
			// #endif
			// #ifdef H5
			if (this.type == 'xuanze') {
				const pages = getCurrentPages();
				const prevPage = pages[pages.length - 2];
				prevPage.address_id = e.currentTarget.dataset.id;
				prevPage.ischoose = 1;
				prevPage.cate = this.cate;
				uni.navigateBack({
					delta: 1
				});
			}
			// #endif
		}
	}
};
</script>
<style>
@import './sendaddress.css';
</style>
