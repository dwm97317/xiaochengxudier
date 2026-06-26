<template>
	<view class="warehouse-page">
		<view class="header header_wi warehouse-header" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3 warehouse-nav">
					<view class="index_wenben_img" @tap="jumpzuo">
						<image :src="imgUrl + '/dzx_img33.png'" mode="widthFix"></image>
					</view>
					<view class="index_wenben warehouse-nav-title">选择仓库地址</view>
					<view class="warehouse-help" @tap="openCourse">?</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
			<view class="warehouse-toolbar">
				<view class="warehouse-search">
					<image class="warehouse-search-icon" :src="imgUrl + '/dzx_img198.png'"></image>
					<input
						class="warehouse-search-input"
						type="text"
						:value="searchKeyword"
						placeholder="快速查找仓库..."
						placeholder-class="warehouse-search-placeholder"
						@input="onSearchInput"
					/>
				</view>
				<scroll-view class="warehouse-tabs" scroll-x>
					<view
						v-for="tab in regionTabs"
						:key="tab"
						:class="['warehouse-tab', activeRegion === tab ? 'warehouse-tab-active' : '']"
						@tap="setActiveRegion"
						:data-region="tab"
					>
						{{ tab }}
					</view>
				</scroll-view>
			</view>
		</view>

		<view class="warehouse-content" :style="'padding-top:' + (navH + 122) + 'px;'">
			<view class="warehouse-guide">
				<view class="warehouse-guide-item">
					<view class="warehouse-guide-icon">1</view>
					<text>选仓</text>
				</view>
				<view class="warehouse-guide-line"></view>
				<view class="warehouse-guide-item">
					<view class="warehouse-guide-icon">2</view>
					<text>复制</text>
				</view>
				<view class="warehouse-guide-line"></view>
				<view class="warehouse-guide-item">
					<view class="warehouse-guide-icon">3</view>
					<text>备注</text>
				</view>
			</view>

			<view class="warehouse-section" v-if="filteredWarehouseList.length">
				<view class="warehouse-card" v-for="(item, index) in filteredWarehouseList" :key="item.shop_id || index">
					<view class="warehouse-card-head">
						<view class="warehouse-card-head-main">
							<view class="warehouse-card-title-row">
								<text class="warehouse-card-title">{{ item.shop_name }}</text>
								<text class="warehouse-badge warehouse-badge-primary" v-if="index === 0">默认</text>
								<text class="warehouse-badge warehouse-badge-soft">{{ getRegionLabel(item) }}</text>
							</view>
							<text class="warehouse-card-subtitle">{{ getWarehouseSubtitle(item) }}</text>
						</view>
						<text class="warehouse-status">正常收货</text>
					</view>

					<view class="warehouse-info">
						<view class="warehouse-info-row" v-if="item.linkman">
							<text class="warehouse-info-label">{{ getItemLabel(item, 'linkman', '收件人') }}</text>
							<view class="warehouse-info-value">
								<text>{{ item.linkman }}</text>
								<view class="warehouse-copy-mini" @tap="copyField(item.linkman, getItemLabel(item, 'linkman', '收件人') + '已复制')">复制</view>
							</view>
						</view>
						<view class="warehouse-info-row">
							<text class="warehouse-info-label">{{ getItemLabel(item, 'phone', '电话') }}</text>
							<view class="warehouse-info-value">
								<text>{{ item.phone || '--' }}</text>
								<view class="warehouse-copy-mini" @tap="copyField(item.phone || '', getItemLabel(item, 'phone', '电话') + '已复制')">复制</view>
							</view>
						</view>
						<view class="warehouse-info-row warehouse-info-row-address">
							<text class="warehouse-info-label">{{ getItemLabel(item, 'address', '地址') }}</text>
							<view class="warehouse-info-value warehouse-info-value-block">
								<text>{{ getAddressText(item) }}</text>
								<view class="warehouse-copy-mini" @tap="copyField(getAddressText(item), getItemLabel(item, 'address', '地址') + '已复制')">复制</view>
							</view>
						</view>
						<view class="warehouse-info-row" v-if="item.post">
							<text class="warehouse-info-label">{{ getItemLabel(item, 'post', '邮编') }}</text>
							<view class="warehouse-info-value">
								<text>{{ item.post }}</text>
								<view class="warehouse-copy-mini" @tap="copyField(item.post, getItemLabel(item, 'post', '邮编') + '已复制')">复制</view>
							</view>
						</view>
					</view>

					<view class="warehouse-tip">
						<view class="warehouse-tip-dot"></view>
						<text>{{ item.important_notice || '购物平台的姓名、地址、备注信息请完整填写，备注栏记得写专属唛头。' }}</text>
					</view>

					<view class="warehouse-actions">
						<view class="warehouse-action-primary" @tap="copyFullAddress" :data-index="index">一键复制完整地址</view>
						<view class="warehouse-action-secondary" @tap="chakan" :data-id="item.shop_id">查看详情</view>
					</view>
				</view>
			</view>

			<view class="warehouse-empty" v-else>
				<image :src="imgUrl + '/dzx_img43.png'"></image>
				<text>{{ searchKeyword ? '未找到匹配仓库' : $t('common.暂无数据') }}</text>
			</view>

			<view class="warehouse-faq">
				<view class="warehouse-faq-title">常见问题</view>
				<view class="warehouse-faq-list">
					<view class="warehouse-faq-item" @tap="openCourse">
						<text>如何填写仓库地址和备注唛头？</text>
						<text class="warehouse-faq-arrow">></text>
					</view>
					<view class="warehouse-faq-item" @tap="callService">
						<text>选仓不确定，联系客服帮我推荐</text>
						<text class="warehouse-faq-arrow">></text>
					</view>
				</view>
			</view>
		</view>

		<view class="warehouse-footer">
			<view class="warehouse-footer-text">
				<text class="warehouse-footer-title">需要更合适的物流方案？</text>
				<text class="warehouse-footer-subtitle">专人客服即时响应，帮你快速选仓</text>
			</view>
			<view class="warehouse-footer-btn" @tap="callService">在线咨询</view>
		</view>

		<view class="warehouse-toast" v-if="toastVisible">{{ toastText }}</view>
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
			cangkulist: [],
			searchKeyword: '',
			activeRegion: '全部',
			servicePhone: uni.getStorageSync('service_phone') || '',
			toastVisible: false,
			toastText: '',
			toastTimer: null
		};
	},
	computed: {
		regionTabs() {
			var tabs = ['全部'];
			this.cangkulist.forEach(item => {
				var label = this.getRegionLabel(item);
				if (label && tabs.indexOf(label) === -1) {
					tabs.push(label);
				}
			});
			return tabs;
		},
		filteredWarehouseList() {
			var keyword = (this.searchKeyword || '').trim().toLowerCase();
			return this.cangkulist.filter(item => {
				var regionLabel = this.getRegionLabel(item);
				var matchesRegion = this.activeRegion === '全部' || regionLabel === this.activeRegion;
				if (!matchesRegion) {
					return false;
				}
				if (!keyword) {
					return true;
				}
				var searchText = [
					item.shop_name || '',
					item.linkman || '',
					item.phone || '',
					regionLabel,
					this.getAddressText(item),
					item.post || ''
				]
					.join(' ')
					.toLowerCase();
				return searchText.indexOf(keyword) !== -1;
			});
		}
	},
	onShow() {
		this.cangkulistFun();
		this.servicePhone = uni.getStorageSync('service_phone') || '';
	},
	beforeDestroy() {
		if (this.toastTimer) {
			clearTimeout(this.toastTimer);
		}
	},
	methods: {
		onSearchInput(e) {
			this.searchKeyword = e.detail.value || '';
		},
		setActiveRegion(e) {
			this.activeRegion = e.currentTarget.dataset.region || '全部';
		},
		getRegionLabel(item) {
			if (!item || !item.region) {
				return '其他';
			}
			return item.region.province || item.region.city || item.region.region || '其他';
		},
		getAddressText(item) {
			var region = item && item.region ? item.region : {};
			return [region.province || '', region.city || '', region.region || '', item.address || ''].join('');
		},
		getItemLabel(item, key, fallback) {
			if (!item) {
				return fallback;
			}
			return item['translation_' + key] || fallback;
		},
		getWarehouseSubtitle(item) {
			if (item && item.summary) {
				return item.summary;
			}
			var city = item && item.region ? (item.region.city || item.region.region || '') : '';
			if (!city) {
				return 'Warehouse Hub';
			}
			return city + ' Warehouse';
		},
		getFullCopyText(item) {
			var list = [];
			if (item.linkman) {
				list.push(this.getItemLabel(item, 'linkman', '收件人') + '：' + item.linkman);
			}
			if (item.phone) {
				list.push(this.getItemLabel(item, 'phone', '电话') + '：' + item.phone);
			}
			list.push(this.getItemLabel(item, 'address', '地址') + '：' + this.getAddressText(item));
			if (item.post) {
				list.push(this.getItemLabel(item, 'post', '邮编') + '：' + item.post);
			}
			if (item.important_notice) {
				list.push(item.important_notice);
			}
			return list.join('\n');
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
		copyField(text, message) {
			if (!text) {
				uni.showToast({
					title: '暂无可复制内容',
					icon: 'none'
				});
				return;
			}
			uni.setClipboardData({
				data: text,
				success: () => {
					this.showToast(message || '复制成功');
				}
			});
		},
		copyFullAddress(e) {
			var item = this.filteredWarehouseList[e.currentTarget.dataset.index];
			if (!item) {
				return;
			}
			this.copyField(this.getFullCopyText(item), '完整地址已复制');
		},
		chakan(e) {
			uni.navigateTo({
				url: '/pages/indexs/cangkudizhi/cangkudizhi?id=' + e.currentTarget.dataset.id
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
		cangkulistFun() {
			var data = {
				token: uni.getStorageSync('token')
			};
			if (uni.getStorageSync('usermark')) {
				data.usermark = uni.getStorageSync('usermark').mark;
			}
			request.post(`index.php?s=/api/page/storageList&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					this.cangkulist = res.data.data || [];
				}
			});
		},
		jumpzuo() {
			uni.navigateBack();
		}
	}
};
</script>

<style>
@import './cangkudizhi_list.css';
</style>
