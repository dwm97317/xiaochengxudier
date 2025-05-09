<template>
	<view class="indexs">
		<view class="header header_lan" :style="'padding-top: ' + navH + 'px;'">
			<view class="header_height" :style="'height:' + gaodu + 'px;line-height:' + gaodu + 'px;top:' + gaodutops + 'px;'">
				<view class="index_h_cont3">
					<view class="index_wenben_img" @tap="jumpzuo"><image :src="imgUrl + '/dzx_img22.png'" mode="widthFix"></image></view>
					<view class="index_wenben baise">{{ $t('common.预约上门取件') }}</view>
				</view>
			</view>
			<view class="coloe_title">s</view>
		</view>
		<view class="index_center" :style="'padding-top:' + (navH + 50) + 'px;padding-bottom: 120rpx;'">
			<view class="baoguo_center">
				<view class="my_querendb_item1">
					<view class="my_querendb_item1_dis" v-if="jaddresslistquanbu.length == 0" @tap="selectjAddress()">
						<view class="my_querendb_item1_l">
							<image :src="imgUrl + '/dzx_img164.png'"></image>
							<text>{{ $t('common.添加寄件地址') }}</text>
						</view>
						<view class="my_querendb_item1_rr">
							<image :src="imgUrl + '/dzx_img165.png'"></image>
						</view>
					</view>
					<view class="my_querendb_item1_dis" v-if="jaddresslistquanbu.length != 0">
						<image :src="imgUrl + '/dzx_img164.png'"></image>
						<view class="my_querendb_item1_ltxt">
							<view class="my_querendb_item1_lt1">{{ jaddresslist.name }} {{ jaddresslist.phone }}</view>
							<view class="my_querendb_item1_lt2">
								{{ jaddresslist.country }}{{ jaddresslist.province }}{{ jaddresslist.city }}{{ jaddresslist.district }}{{ jaddresslist.detail }} {{ jaddresslist.door }}
							</view>
						</view>
					</view>
					<view class="my_querendb_item1_r">
						<text @tap="selectjAddress()">{{ $t('common.更换上门地址') }}</text>
					</view>
				</view>
				<view class="my_querendb_item1">
					<view class="my_querendb_item1_dis" v-if="arrlistquanbu.length == 0" @tap="selectsAddress()">
						<view class="my_querendb_item1_l">
							<image :src="imgUrl + '/dzx_img164.png'"></image>
							<text>{{ $t('common.添加收件地址') }}</text>
						</view>
						<view class="my_querendb_item1_rr">
							<image :src="imgUrl + '/dzx_img165.png'"></image>
						</view>
					</view>
					<view class="my_querendb_item1_dis" v-if="arrlistquanbu.length != 0">
						<image :src="imgUrl + '/dzx_img164.png'"></image>
						<view class="my_querendb_item1_ltxt">
							<view class="my_querendb_item1_lt1">{{ arrlist.name }} {{ arrlist.phone }}</view>
							<view class="my_querendb_item1_lt2">
								{{ arrlist.country }}{{ arrlist.province }}{{ arrlist.city }}{{ arrlist.district }}{{ arrlist.detail }} {{ arrlist.door }}
							</view>
						</view>
					</view>
					<view class="my_querendb_item1_r">
						<text @tap="selectsAddress()">{{ $t('common.更换收件地址') }}</text>
					</view>
				</view>
				
				<view class="my_querendb_item1_img">
					<image :src="imgUrl + '/dzx_img46.png'"></image>
				</view>
				</view>
				<view class="baoguo_item2">
					<view class="baoguo_item2_cont" @tap="guojiatz" v-if="userclient.visitdoor.is_country==1">
						<view class="baoguo_item2_cont_l">
							<image :src="imgUrl + '/dzx_img23.png'"></image>
							<text>{{ $t('common.寄往国家') }}</text>
						</view>
						<view class="baoguo_item2_cont_r">
							<text>{{ guojianame }}</text>
							<image :src="imgUrl + '/dzx_img25.png'"></image>
						</view>
					</view>
					<view class="baoguo_item2_cont" v-if="userclient.visitdoor.is_shop==1">
						<view class="baoguo_item2_cont_l">
							<image :src="imgUrl + '/dzx_img24.png'"></image>
							<text>{{ $t('common.集运仓库') }}</text>
						</view>
						<picker @change="bindPickerChange" :value="index" :range="cangkuarray">
							<view class="baoguo_item2_cont_r">
								<text>{{ cangkuarray[index] }}</text>
								<image :src="imgUrl + '/dzx_img25.png'"></image>
							</view>
						</picker>
					</view>
				</view>
				
				<!-- 上门时间选择 -->
				<view class="baoguo_item2" v-if="userclient.visitdoor.is_pickup_time==1">
				  <view class="baoguo_item2_cont" @tap="openDateTimePicker">
				    <view class="baoguo_item2_cont_l">
				      <image style="width: 13px;height: 17px;" :src="imgUrl + '/dzx_img33.png'"></image>
				      <text>{{ $t('common.上门时间') }}</text>
				    </view>
				    <view class="baoguo_item2_cont_r">
				      <text>{{ getDisplayTimeText() }}</text>
				      <image :src="imgUrl + '/dzx_img25.png'"></image>
				    </view>
				  </view>
				</view>
				
				<!-- 日期时间选择器弹窗 -->
				<view class="datetime-picker-modal" v-if="showDateTimePicker">
				  <view class="datetime-picker-mask" @tap="showDateTimePicker = false"></view>
				  <view class="datetime-picker-content">
				    <view class="datetime-picker-header">
				      <text class="datetime-picker-title">{{ $t('common.选择上门时间') }}</text>
				      <text class="datetime-picker-close" @tap="showDateTimePicker = false">×</text>
				    </view>
				    <view class="datetime-picker-body">
				      <!-- 左侧日期选择 -->
				      <view class="datetime-picker-date">
				        <view class="datetime-picker-month">{{currentYear}}年{{currentMonth}}月</view>
				        <scroll-view scroll-y class="datetime-picker-date-list">
				          <view 
				            v-for="(item, index) in dateTimeList" 
				            :key="index"
				            class="datetime-picker-date-item"
				            :class="{
				              'active': selectedDate === item.date,
				              'today': index === 0
				            }"
				            @tap="selectedDate = item.date"
				          >
				            <text class="datetime-picker-date-week">{{ item.dateLabel.split(' ')[1] }}</text>
				            <text class="datetime-picker-date-day">{{ item.dateLabel.split(' ')[0] }}</text>
				          </view>
				        </scroll-view>
				      </view>
				      
				      <!-- 右侧时间选择 -->
				      <view class="datetime-picker-time">
				        <scroll-view scroll-y class="datetime-picker-time-list">
				          <template v-if="selectedDate">
				            <view 
				              v-for="(time, tIndex) in dateTimeList.find(item => item.date === selectedDate).timeSlots" 
				              :key="tIndex"
				              class="datetime-picker-time-item"
				              :class="{
				                'active': selectedTime === time.value
				              }"
				              @tap="selectDateTime(selectedDate, time.value)"
				            >
				              {{ time.label }}
				            </view>
				          </template>
				          <view v-else class="datetime-picker-time-tip">
				            请先选择日期
				          </view>
				        </scroll-view>
				      </view>
				    </view>
				  </view>
				</view>
				
				<view class="baoguo_item2">
					<view class="baoguo_item2_cont" @tap="shangpinpinlei" v-if="userclient.visitdoor.is_category==1">
						<view class="baoguo_item2_cont_l">
							<image :src="imgUrl + '/dzx_img28.png'"></image>
							<text>{{ $t('common.物品品类') }}</text>
						</view>
						<view class="baoguo_item2_cont_r">
							<text>{{ shangpinnames }}</text>
							<image :src="imgUrl + '/dzx_img25.png'"></image>
						</view>
					</view>
					<view class="baoguo_item2_cont" v-if="userclient.visitdoor.is_price==1">
						<view class="baoguo_item2_cont_l">
							<image :src="imgUrl + '/dzx_img29.png'"></image>
							<text>{{ $t('common.物品价值') }}({{ price_mode.unit }})</text>
						</view>
						<view class="baoguo_item2_cont_r"><input type="digit" @input="wupinjiazhiFun" :placeholder="$t('common.请输入物品价值')" /></view>
					</view>
					<view class="my_querendb_item2_cont"  v-if="userclient.visitdoor.is_package_type==1">
						<view class="my_querendb_item2_title">
							<text>*</text>
							{{ $t('common.打包发货方式') }}
						</view>
						<view class="my_querendb_item2_txts">
							<view class="my_querendb_item2_wenben">{{ setting.service_des }}</view>
							<view class="my_querendb_item2_txtlist">
								<view
									class="my_querendb_item2_txtcont"
									@tap="gouxuanze"
									:data-key="item.key"
									:data-index="index"
									v-for="(item, index) in baozhuanglist"
									:key="index"
								>
									<image :src="imgUrl + (item.is_show ? 'dzx_img167' : 'dzx_img166') + '.png'"></image>
									<view class="my_querendb_item2_txtcont_t1">
										{{ item.name }}(<text></text>)
										<view>{{ item.desc }}</view>
									</view>
								</view>
							</view>
						</view>
					</view>
					
					<view class="baoguo_item2_cont2" v-if="userclient.visitdoor.is_remark==1">
						<view class="baoguo_item2_cont_l">
							<image :src="imgUrl + '/dzx_img30.png'"></image>
							<text>{{ $t('common.商品备注') }}</text>
						</view>
						<view class="baoguo_item2_cont_txt">
							<textarea @input="shangpinbeizhuFun" :placeholder="$t('common.请输入备注')" name="" id="" cols="30" rows="10"></textarea>
						</view>
					</view>
					<view class="cangkuyuan_saomaruku_item1_cont2" style="border-bottom: none" v-if="userclient.visitdoor.is_images==1">
						<view class="cangkuyuan_saomaruku_item1_cont_l">
							<image :src="imgUrl + '/dzx_img192.png'"></image>
							<text>{{ $t('common.拍照上传') }}</text>
						</view>
						<view class="cangkuyuan_saomaruku_item2_r5" @click="toSelectImage()">
							<view v-for="item in imageSrc" :key="index" class="cangkuyuan_saomaruku_item2_r5_img"><image :src="item"></image></view>
							<view class="cangkuyuan_saomaruku_item2_r5_img"><image :src="imgUrl + '/dzx_img193.png'"></image></view>
						</view>
					</view>
				</view>

				<view class="baoguo_item3" @tap="btnisshow" v-if="userclient.visitdoor.is_xieyi==1">
					<image :src="imgUrl + (isshow ? 'dzx_img31.png' : 'dzx_img32.png')"></image>
					<view class="baoguo_item3_txt">{{ $t('common.已查看并同意') }}</view>
					<view class="baoguo_item3_txt1" @tap="guizeshows">《{{ guizes.article_title }}》</view>
				</view>
				<view class="baoguo_btns">
					<view class="baoguo_btns_posi">
						<view class="baoguo_btn" @tap="tijiao">{{ $t('common.提交订单') }}</view>
					</view>
				</view>
			</view>

			<view class="baoguo_guize" v-if="guizeshow">
				<view class="baoguo_guize_banner">
					<view class="baoguo_guize_title">《{{ guizes.article_title }}》</view>
					<rich-text :nodes="article_content"></rich-text>
					<view class="baoguo_guize_btns" @tap="isguizeshows">
						<view class="baoguo_guize_btns_txt">{{ $t('common.我知道了') }}</view>
					</view>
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
			gaodu: app.globalData.height,
			gaodutops: app.globalData.top,
			imgUrl: app.globalData.imgUrl,
			isshow: false,
			guojiaid: '',
			guojianame: this.$t('请选择国家'),
			price_mode: uni.getStorageSync('price_mode'),
			cangkuarray: [],
			index: 0,
			kuaidirray: [],
			indexkd: 0,
			shangpinids: '',
			shangpinnames: this.$t('请选择商品品类'),
			guizeshow: false,
			kuaididanhao: '',
			kuaididan: '',
			duokuaididan: '',
			wupinjiazhi: '',
			shangpinbeizhu: '',
			address_id: 0,
			guizes: {
				article_title: ''
			},
			baozhuanglist: [{
				key:0,
				name:this.$t('暂不打包'),
				desc:this.$t('我还有其他快递包裹在路上，到齐后一起提交打包'),
				is_show:true,
			},{
				key:1,
				name:this.$t('快速打包'),
				desc:this.$t('我只有一个包裹，到达仓库后请直接打包，我想快点发货'),
				is_show:false,
			}],
			pack_type:0,
			article_content: '',
			kuaidilist: '',
			arrlist: [],
			arrlistquanbu: [],
			cangkuarr: '',
			template_ids: '',
			imageSrc: [],
			imageIds: [],
			jaddress_id:'',
			jaddresslist:[],
			jaddresslistquanbu:[],
			userclient: uni.getStorageSync('userclient'),
			dateTimeList: [],       // 日期时间组合数据
			selectedDate: '',       // 选中的日期
			selectedTime: '',       // 选中的时间段
			showDateTimePicker: false, // 是否显示日期时间选择器
			currentMonth: '',       // 当前显示的月份
			currentYear: ''         // 当前显示的年份
		};
	},
	/**
	 * 生命周期函数--监听页面加载
	 */ 
	onLoad() {
		var that = this;
		that.servicesetting();
		that.initDateTimeData();
	},
	onShow() {
		var that = this;
		that.getSubTemplate();
		that.cangkulist();
		that.guize(); //返回国家id
		let pages = getCurrentPages();
		let currPage = pages[pages.length - 1];
		that.guojiaid = currPage.guojiaid || ''
		that.guojianame = currPage.guojianame || ''
		that.settingFun();
		if (currPage.ids) {
			that.shangpinids = currPage.ids
			that.shangpinnames = currPage.names
		}
		// #ifdef MP-WEIXIN
		if (currPage.data && currPage.data.address_id) {
			if(currPage.data.cate=='j'){
				that.jaddress_id = currPage.data.address_id;
				that.jdizhilist();
			}
			if(currPage.data.cate=='s'){
				that.address_id = currPage.data.address_id;
				that.dizhilist();
			}
		}
		// #endif
		// #ifdef H5
		if (currPage && currPage.address_id) {
			if(currPage.cate=='j'){
				that.jaddress_id = currPage.address_id;
				that.jdizhilist();
			}
			if(currPage.cate=='s'){
				that.address_id = currPage.address_id;
				that.dizhilist();
			}
		}
		// #endif
	},
	/**
	 * 生命周期函数--监听页面初次渲染完成
	 */
	onReady: function() {},
	/**
	 * 生命周期函数--监听页面隐藏
	 */
	onHide: function() {},
	/**
	 * 生命周期函数--监听页面卸载
	 */
	onUnload: function() {},
	/**
	 * 页面相关事件处理函数--监听用户下拉动作
	 */
	onPullDownRefresh: function() {},
	/**
	 * 页面上拉触底事件的处理函数
	 */
	onReachBottom: function() {},
	/**
	 * 用户点击右上角分享
	 */
	onShareAppMessage: function() {},
	methods: {
		initDateTimeData() {
		  const dateTimeList = [];
		  const days = ['今天', '明天', '后天'];
		  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
		  const now = new Date();
		  const currentHour = now.getHours();
		  
		  // 生成时间段 (8:00-20:00，每2小时)
		  const generateTimeSlots = () => {
		    const slots = [];
		    for (let hour = 8; hour < 20; hour += 2) {
		      const startHour = hour.toString().padStart(2, '0');
		      const endHour = (hour + 2).toString().padStart(2, '0');
		      let period = hour < 12 ? '上午' : hour < 18 ? '下午' : '晚上';
		      
		      slots.push({
		        value: `${startHour}:00~${endHour}:00`,
		        label: `${period} ${startHour}:00~${endHour}:00`,
		        startHour: hour
		      });
		    }
		    return slots;
		  };
		
		  const allTimeSlots = generateTimeSlots();
		  let defaultSelected = false; // 标记是否已设置默认选择
		  
		  for (let i = 0; i < 3; i++) {
		    const date = new Date();
		    date.setDate(date.getDate() + i);
		    
		    const dateStr = this.formatDate(date);
		    const weekday = weekdays[date.getDay()];
		    const dateLabel = `${days[i]} ${weekday}`;
		    
		    // 处理时间段
		    let timeSlots = [...allTimeSlots];
		    if (i === 0) { // 今天
		      timeSlots = allTimeSlots.filter(slot => slot.startHour > currentHour);
		      if (timeSlots.length === 0) continue; // 今天太晚，不显示
		      
		      // 自动选择今天和最近的时间段（初次加载时）
		      if (!defaultSelected && timeSlots.length > 0) {
		        this.selectedDate = dateStr;
		        this.selectedTime = timeSlots[0].value;
		        defaultSelected = true;
		      }
		    }
		    
		    dateTimeList.push({
		      date: dateStr,
		      dateLabel: dateLabel,
		      timeSlots: timeSlots
		    });
		  }
		  
		  this.dateTimeList = dateTimeList;
		},
		  
		  // 打开日期时间选择器
		 openDateTimePicker() {
		   // 如果还没有选择过时间，初始化默认选择
		   if (!this.selectedDate || !this.selectedTime) {
		     const today = this.dateTimeList.find(item => item.dateLabel.startsWith('今天'));
		     if (today && today.timeSlots.length > 0) {
		       this.selectedDate = today.date;
		       this.selectedTime = today.timeSlots[0].value;
		     }
		   }
		   this.showDateTimePicker = true;
		 },
		  
		  // 选择日期和时间
		  selectDateTime(date, time) {
		    this.selectedDate = date;
		    this.selectedTime = time;
		    this.showDateTimePicker = false;
		  },
		  // 格式化日期
		    formatDate(date) {
		      const year = date.getFullYear();
		      const month = (date.getMonth() + 1).toString().padStart(2, '0');
		      const day = date.getDate().toString().padStart(2, '0');
		      return `${year}-${month}-${day}`;
		    },
		    
		    // 获取日期显示标签
		    getDateLabel(date) {
		      const today = new Date();
		      const tomorrow = new Date();
		      tomorrow.setDate(tomorrow.getDate() + 1);
		      
		      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
		      
		      if (date.toDateString() === today.toDateString()) {
		        return '今天 ' + weekdays[date.getDay()];
		      } else if (date.toDateString() === tomorrow.toDateString()) {
		        return '明天 ' + weekdays[date.getDay()];
		      } else {
		        const month = date.getMonth() + 1;
		        const day = date.getDate();
		        return `${month}月${day}日 ${weekdays[date.getDay()]}`;
		      }
		    },
		  
		  // 获取显示的时间文本
		  getDisplayTimeText() {
		    if (!this.selectedDate) return this.$t('common.请选择上门时间');
		    
		    const dateObj = this.dateTimeList.find(item => item.date === this.selectedDate);
		    const timeObj = dateObj.timeSlots.find(item => item.value === this.selectedTime);
		    
		    return `${dateObj.dateLabel} ${timeObj ? timeObj.label : ''}`;
		  },
		//设置
		settingFun() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					var is_package_type = res.data.data.userclient.visitdoor.is_package_type
					that.visitdoor = res.data.data.userclient.visitdoor
					if(is_package_type==0){
						that.pack_type = res.data.data.userclient.visitdoor.package_type
					}
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
				}
			});
		},
		//勾选包装
		gouxuanze(e) {
			var that = this;
			var baozhuanglist = that.baozhuanglist;
			if(e.currentTarget.dataset.key==0){
				baozhuanglist[0].is_show = !baozhuanglist[0].is_show;
				baozhuanglist[1].is_show = !baozhuanglist[0].is_show; 
			}
			if(e.currentTarget.dataset.key==1){
				baozhuanglist[1].is_show = !baozhuanglist[1].is_show;
				baozhuanglist[0].is_show = !baozhuanglist[1].is_show;
			}
			that.pack_type = baozhuanglist[0].is_show==true?0:1;
			console.log(that.pack_type,6544)
			that.baozhuanglist =  baozhuanglist
		},
		toSelectImage() {
			var that = this;
			uni.chooseImage({
				count: 9, // 最多可以选择的图片张数，默认9
				sizeType: ['original', 'compressed'], //original 原图，compressed 压缩图，默认二者都有
				sourceType: ['album', 'camera'], //album 从相册选图，camera 使用相机，默认二者都有。如需直接开相机或直接选相册，请只使用一个选项
				success: function(res) {
					//判断图片格式
					uni.showLoading({
						title:'上传中...'
					})
					console.log(res)
					for(var i=0;i<res.tempFiles.length;i++){
						if(res.tempFiles[0]['size']>2*1024*1024){
							uni.showToast({
								title: '图片大小不能超过2M',
								icon: 'none',
								duration: 3000
							});
							return;
						}
						
						that.uploadImgFile(res.tempFiles[0],that)
					}
				}
			});
		},
		uploadImgFile(filePath) {
			var that = this;
			uni.uploadFile({
				url:app.globalData['url']+"/index.php?s=/api/upload/image&wxapp_id="+ uni.getStorageSync('web_id')+"&token="+uni.getStorageSync('token'),
				filePath: filePath.path,
				name: 'iFile',
				success: response => {
					let res = JSON.parse(response.data);
					uni.hideLoading();
					if (res.code == 1) {
						that.imageSrc.push(res.data.file_path);
						that.imageIds.push(res.data.file_id);
					}
					console.log(that.imageSrc, '--666--res');
				},
				fail: err => {
					uni.hideLoading();
					console.log('请求失败_______________', err);
				}
			});
		},
		//验货规则
		guize() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/article/report_note&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					var article_content = res.data.data.detail.article_content;
					article_content = article_content.replace(/<img/gi, '<img style="max-width:100%;height:auto;display:block" ');
					that.guizes = res.data.data.detail
					that.article_content = article_content
				}
			});
		},
		selectjAddress() {
			uni.navigateTo({
				url: '/subPackage/pages/address/sendaddress/sendaddress?type=xuanze&cate=j'
			});
		},
		selectsAddress() {
			uni.navigateTo({
				url: '/subPackage/pages/address/reciveaddress/reciveaddress?type=xuanze&cate=s'
			});
		},
		//寄地址列表
		dizhilist() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/address/lists&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					console.log(this.address_id, 'addid');
					if (that.address_id != '') {
						var items = {};
						for (var i = 0; i < res.data.data.list.length; i++) {
							if (that.address_id == res.data.data.list[i].address_id) {
								items = res.data.data.list[i];
							}
						}
						that.arrlist = items
						that.arrlistquanbu = res.data.data.list
					} else {
						that.arrlist = res.data.data.list[0]
						that.address_id = res.data.data.list[0]['address_id']
						that.arrlistquanbu = res.data.data.list
					}
				}
			});
		},
		//收地址列表
		jdizhilist() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/address/lists&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					if (that.jaddress_id != '') {
						var items = {};
						for (var i = 0; i < res.data.data.list.length; i++) {
							if (that.jaddress_id == res.data.data.list[i].address_id) {
								items = res.data.data.list[i];
							}
						}
						that.jaddresslist = items
						that.jaddresslistquanbu = res.data.data.list
					} else {
						that.jaddresslist = res.data.data.list[0]
						that.jaddress_id = res.data.data.list[0]['address_id']
						that.jaddresslistquanbu = res.data.data.list
					}
				}
			});
		},
		getStorageIndex(modelid) {
			var storagelist = this.cangkuarr;
			for (var l in storagelist) {
				if (storagelist[l]['shop_id'] == modelid) {
					return l;
				}
			}
			return false;
		},

		//商品备注
		shangpinbeizhuFun(e) {
			this.shangpinbeizhu = e.detail.value
		},

		//物品价值
		wupinjiazhiFun(e) {
			this.wupinjiazhi = e.detail.value
		},
		//清空快递单号
		clearkuaididanhao() {
			this.kuaididanhao = ''
		},

		//提交
		tijiao() {
			var that = this;
			var data = {
				country_id: that.guojiaid,
				//国家id
				storage_id: that.cangkuarr[that.index].shop_id,
				//仓库id
				class_ids: that.shangpinids,
				//物品品类
				price: that.wupinjiazhi,
				//物品价值
				remark: that.shangpinbeizhu,
				//地址
				address_id: that.address_id,
				//地址
				jaddress_id: that.jaddress_id,
				pack_type:that.pack_type,
				//图片
				imageIds: that.imageIds,
				pickup_date: that.selectedDate,
				pickup_time: that.selectedTime,
				//商品备注
				token: uni.getStorageSync('token') //token用户登录凭证
			};
			if (that.jaddress_id == 0) {
				uni.showToast({
					title: this.$t('请填写寄件地址'),
					icon: 'none'
				});
				return;
			}
			if (that.address_id == 0) {
				uni.showToast({
					title: this.$t('请填写收件地址'),
					icon: 'none'
				});
				return;
			}
			// 添加上门时间验证
			if (that.userclient.visitdoor.is_pickup_time==1 && that.userclient.visitdoor.is_pickup_time_force==1) {
			    if (!that.selectedDate || !that.selectedTime) {
			      uni.showToast({
			        title: '请选择上门时间',
			        icon: 'none'
			      });
			      return;
			    }
			};
			if (data.storage_id=='' && that.userclient.visitdoor.is_shop && that.userclient.visitdoor.is_shop_force==1) {
				uni.showToast({
					title: this.$t('请选择仓库'),
					icon: 'none'
				});
				return;
			};
			
			if (data.country_id == '' && that.userclient.visitdoor.is_country==1 && that.userclient.visitdoor.is_country_force==1) {
				uni.showToast({
					title: this.$t('请选择国家'),
					icon: 'none'
				});
				return;
			} 
			if (that.shangpinids=='' && that.userclient.visitdoor.is_category==1 && that.userclient.visitdoor.is_category_force==1) {
				uni.showToast({
					title: this.$t('物品分类不能为空'),
					icon: 'none'
				});
				return;
			};
			if (data.wupinjiazhi == '' && that.userclient.visitdoor.is_price==1 && that.userclient.visitdoor.is_price_force==1) {
				uni.showToast({
					title: this.$t('物品价值不可为空'),
					icon: 'none'
				});
				return;
			}
			if (that.shangpinbeizhu=='' && that.userclient.visitdoor.is_remark==1 && that.userclient.visitdoor.is_remark_force==1) {
				uni.showToast({
					title: this.$t('必须填写备注信息'),
					icon: 'none'
				});
				return;
			};
			if (that.imageIds=='' && that.userclient.visitdoor.is_images==1 && that.userclient.visitdoor.is_images_force==1) {
				uni.showToast({
					title: this.$t('必须上传包裹图片'),
					icon: 'none'
				});
				return;
			};
			if (that.isshow==false && that.userclient.visitdoor.is_xieyi==1 && that.userclient.visitdoor.is_xieyi_force==1) {
				uni.showToast({
					title: this.$t('请先查看并勾选规则'),
					icon: 'none'
				});
				return;
			}
			request.post(`index.php?s=/api/package/appreport&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					uni.requestSubscribeMessage({
						tmplIds: that.template_ids,
						//需要订阅的消息模板的id的集合，一次调用最多可订阅3条消息
						// 消息模板id在[微信公众平台(mp.weixin.qq.com)-功能-订阅消息]中配置
						success(res1) {
							that.clearkuaididanhao();
							// 接口调用成功的回调函数
							uni.showToast({
								title: res.data.data,
								icon: 'success'
							});
							if (
								res[that.template_ids] == 'accept' // Object res   [TEMPLATE_ID]是动态的键，即模板id，值包括'accept'、'reject'、'ban'。
								// 'accept'表示用户同意订阅该条id对应的模板消息，'reject'表示用户拒绝订阅该条id对应的模板消息，'ban'表示已被后台封禁。
							) {
								if (that.subscribeMes) {
									uni.showToast({
										title: this.$t('订阅成功!'),
										duration: 1500,
										icon: 'success',

										success(data) {
											that.subscribeMes = false;
										}
									});
								}

								uni.navigateTo({
									url: '/pages/indexs/dairuku/dairuku'
								});
							} else {
								uni.navigateTo({
									url: '/pages/indexs/dairuku/dairuku'
								});
							}
						},

						fail(res) {
							console.log(res);
							// 接口调用失败的回调函数
							if (res.errCode === 20004) {
								uni.showModal({
									title: this.$t('温馨提示'),
									content: this.$t('您已拒绝授权，将无法在微信中收到回复通知'),
									showCancel: false,
									success: res => {
										if (res.confirm) {
											uni.navigateTo({
												url: '/pages/indexs/dairuku/dairuku'
											});
										}
									}
								});
							}
						}
					});
					uni.showToast({
						title: res.data.data,
						icon: 'none'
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
		},

		isguizeshows() {
			this.guizeshow = false
		},

		guizeshows() {
			this.guizeshow = true
		},

		//品类
		shangpinpinlei() {
			uni.navigateTo({
				url: '/pages/indexs/shangpinpinlei/shangpinpinlei'
			});
		},

		//选择国家
		guojiatz() {
			uni.navigateTo({
				url: '/pages/indexs/baoguoyg_guojia/baoguoyg_guojia'
			});
		},

		//仓库列表
		cangkulist() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.get(`index.php?s=/api/package/storage&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					var arrlist = [];
					for (var i = 0; i < res.data.data.length; i++) {
						arrlist.push(res.data.data[i].shop_name);
					}
					this.cangkuarray = arrlist
					this.cangkuarr = res.data.data
				}
			});
		},

		getSubTemplate: function() {
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.get(`index.php?s=/api/package/SubTempate&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					this.template_ids = res.data.data.template_ids
				}
			});
		},

		//选择仓库
		bindPickerChange: function(e) {
			this.index = e.detail.value
		},

		btnisshow() {
			this.isshow = !this.isshow
		},
		servicesetting(){
			var that = this;
			var data = {
				token: uni.getStorageSync('token')
			};
			request.post(`index.php?s=/api/page/service&wxapp_id=` + uni.getStorageSync('web_id'), data).then(res => {
				if (res.data.code == 1) {
					that.userclient = res.data.data.userclient
					that.guojiaid = res.data.data.country?res.data.data.country.id:0;
					that.guojianame = res.data.data.country?res.data.data.country.title:'';
					that.country_id = res.data.data.country?res.data.data.country.id:0;
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none'
					});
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
@import './baoguoyg.css';
</style>
