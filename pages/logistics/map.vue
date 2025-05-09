<template>
  <view class="container">
    <!-- 地图容器 -->
    <map 
      id="logisticsMap"
      style="width: 100%; height: 100vh;"
      :latitude="center.latitude"
      :longitude="center.longitude"
      :markers="markers"
      :polyline="polyline"
      :show-location="true"
      :enable-traffic="false"
      :enable-zoom="true"
      :enable-scroll="true"
      :enable-rotate="false"
      :scale="mapScale"
      @markertap="onMarkerTap"
      @regionchange="onRegionChange"
    >
    </map>
    
    <!-- 返回按钮 -->
    <view class="back-btn" @click="navigateBack">
      <text class="back-text">返回</text>
    </view>
    
    <!-- 缩放控制 -->
    <view class="zoom-controls">
      <view class="zoom-btn" @click="zoomIn">
        <text class="zoom-text">+</text>
      </view>
      <view class="zoom-btn" @click="zoomOut">
        <text class="zoom-text">-</text>
      </view>
    </view>
    
    <!-- 当前位置按钮 -->
    <view class="location-btn" @click="moveToCurrentLocation">
      <image src="/static/map/location.png" mode="aspectFit" style="width: 40rpx; height: 40rpx;"></image>
    </view>
    
    <!-- 底部信息面板 -->
    <view class="info-panel">
      <view class="info-header">
        <text class="title">物流轨迹</text>
        <text class="status" :style="{color: statusColor}">{{currentStatus}}</text>
      </view>
      <scroll-view scroll-y class="log-list">
        <view 
          v-for="(item, index) in logisticsData" 
          :key="index"
          class="log-item"
          :class="{active: index === activeIndex}"
          @click="focusOnMarker(index)"
        >
          <view class="log-time">{{formatTime(item.time)}}</view>
          <view class="log-location">{{item.location}}</view>
          <view class="log-desc">{{item.description}}</view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      center: {
        latitude: 30,
        longitude: 0,
      },
      markers: [],
      polyline: [],
      logisticsData: [],
      activeIndex: 0,
      currentStatus: '运输中',
      mapScale: 3,
      statusColor: '#1890FF',
      isMapMoving: false,
      currentLocation: null
    }
  },
  onLoad() {
    this.fetchLogisticsData();
    this.getCurrentLocation();
  },
  methods: {
    navigateBack() {
      uni.navigateBack();
    },
    
    // 获取当前位置
    getCurrentLocation() {
      uni.getLocation({
        type: 'gcj02',
        success: (res) => {
          this.currentLocation = {
            latitude: res.latitude,
            longitude: res.longitude
          };
        }
      });
    },
    
    // 移动到当前位置
    moveToCurrentLocation() {
      if (this.currentLocation) {
        this.center = {...this.currentLocation};
        this.mapScale = 15;
        const mapContext = uni.createMapContext('logisticsMap', this);
        mapContext.moveToLocation({
          latitude: this.currentLocation.latitude,
          longitude: this.currentLocation.longitude
        });
      } else {
        uni.showToast({
          title: '获取位置失败',
          icon: 'none'
        });
      }
    },
    
    fetchLogisticsData() {
      // 模拟全球物流数据
      const mockData = [
        {
          time: '2023-05-01 08:00:00',
          latitude: 39.9042,
          longitude: 116.4074,
          description: '货物已出库',
          location: '北京仓库',
          status: '已出库'
        },
        {
          time: '2023-05-02 12:30:00',
          latitude: 55.7558,
          longitude: 37.6173,
          description: '国际运输中',
          location: '莫斯科中转站',
          status: '国际运输'
        },
        {
          time: '2023-05-04 09:15:00',
          latitude: 48.8566,
          longitude: 2.3522,
          description: '欧洲分拨中心',
          location: '巴黎分拨中心',
          status: '欧洲运输'
        },
        {
          time: '2023-05-06 14:00:00',
          latitude: 40.7128,
          longitude: -74.0060,
          description: '已到达目的地',
          location: '纽约配送中心',
          status: '已送达'
        }
      ];
      
      this.logisticsData = mockData;
      this.updateStatus(mockData[mockData.length - 1].status);
      this.initMap(mockData);
    },
    
    updateStatus(status) {
      this.currentStatus = status;
      const statusColors = {
        '已出库': '#52C41A',
        '运输中': '#1890FF',
        '国际运输': '#722ED1',
        '欧洲运输': '#13C2C2',
        '已送达': '#FA8C16',
        '已到达': '#FA8C16'
      };
      this.statusColor = statusColors[status] || '#1890FF';
    },
    
    initMap(data) {
      if (data.length === 0) return;
      
      this.calculateViewport(data);
      
      this.markers = data.map((item, index) => ({
        id: index,
        latitude: item.latitude,
        longitude: item.longitude,
        title: item.location,
        iconPath: index === 0 ? '/static/map/start.png' : 
                 index === data.length - 1 ? '/static/map/end.png' : 
                 '/static/map/mid.png',
        width: 30,
        height: 30,
        callout: {
          content: `${item.location}\n${this.formatTime(item.time)}`,
          color: '#333',
          fontSize: 12,
          borderRadius: 4,
          padding: 8,
          display: 'ALWAYS'
        }
      }));
      
      this.polyline = [{
        points: data.map(item => ({
          latitude: item.latitude,
          longitude: item.longitude
        })),
        color: this.statusColor,
        width: 4,
        arrowLine: true,
        arrowIconPath: '/static/map/arrow.png',
        borderWidth: 2,
        borderColor: '#FFFFFF'
      }];
    },
    
    calculateViewport(points) {
      if (points.length === 0) return;
      
      let minLat = points[0].latitude;
      let maxLat = points[0].latitude;
      let minLng = points[0].longitude;
      let maxLng = points[0].longitude;
      
      points.forEach(point => {
        minLat = Math.min(minLat, point.latitude);
        maxLat = Math.max(maxLat, point.latitude);
        minLng = Math.min(minLng, point.longitude);
        maxLng = Math.max(maxLng, point.longitude);
      });
      
      this.center = {
        latitude: (minLat + maxLat) / 2,
        longitude: (minLng + maxLng) / 2
      };
      
      const latDiff = maxLat - minLat;
      const lngDiff = maxLng - minLng;
      const maxDiff = Math.max(latDiff, lngDiff);
      
      // 动态计算缩放级别
      if (maxDiff > 100) this.mapScale = 2;
      else if (maxDiff > 60) this.mapScale = 3;
      else if (maxDiff > 30) this.mapScale = 4;
      else if (maxDiff > 15) this.mapScale = 5;
      else if (maxDiff > 7) this.mapScale = 6;
      else if (maxDiff > 3) this.mapScale = 7;
      else if (maxDiff > 1) this.mapScale = 8;
      else this.mapScale = 10;
    },
    
    onMarkerTap(e) {
      this.activeIndex = e.markerId;
    },
    
    focusOnMarker(index) {
      this.activeIndex = index;
      const marker = this.markers[index];
      this.center = {
        latitude: marker.latitude,
        longitude: marker.longitude
      };
      
      const mapContext = uni.createMapContext('logisticsMap', this);
      mapContext.moveToLocation({
        latitude: marker.latitude,
        longitude: marker.longitude
      });
      
      this.mapScale = 12;
    },
    
    zoomIn() {
      if (this.mapScale < 20) {
        this.mapScale += 1;
      }
    },
    
    zoomOut() {
      if (this.mapScale > 3) {
        this.mapScale -= 1;
      }
    },
    
    onRegionChange(e) {
      if (e.type === 'begin') {
        this.isMapMoving = true;
      } else if (e.type === 'end') {
        this.isMapMoving = false;
      }
    },
    
    formatTime(timeStr) {
      if (!timeStr) return '';
      const [date, time] = timeStr.split(' ');
      return `${date}\n${time}`;
    }
  }
}
</script>

<style scoped>
.container {
  position: relative;
  width: 100%;
  height: 100vh;
  position: fixed;
  top:0;
  padding: 0;
}

/* 返回按钮样式 */
.back-btn {
  position: fixed;
  top: 80rpx;
  left: 30rpx;
  width: 80rpx;
  height: 80rpx;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

/* 缩放控制 */
.zoom-controls {
  position: fixed;
  top: 180rpx;
  right: 30rpx;
  z-index: 1000;
  display: flex;
  flex-direction: column;
}

.zoom-btn {
  width: 80rpx;
  height: 80rpx;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.zoom-text {
  font-size: 40rpx;
  font-weight: bold;
  color: #333;
}

/* 当前位置按钮 */
.location-btn {
  position: fixed;
  bottom: 300rpx;
  right: 30rpx;
  width: 80rpx;
  height: 80rpx;
  background-color: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.info-panel {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  border-top-left-radius: 16rpx;
  border-top-right-radius: 16rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
  padding: 20rpx;
  z-index: 999;
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20rpx;
  border-bottom: 1rpx solid #eee;
}

.title {
  font-size: 32rpx;
  font-weight: bold;
}

.status {
  font-size: 28rpx;
  padding: 6rpx 16rpx;
  background: #f5f5f5;
  border-radius: 30rpx;
}

.log-list {
  max-height: 40vh;
  margin-top: 20rpx;
}

.log-item {
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.log-item.active {
  background-color: #f9f9f9;
}

.log-time {
  font-size: 24rpx;
  color: #999;
  margin-bottom: 10rpx;
  white-space: pre-line;
}

.log-desc {
  font-size: 28rpx;
  color: #333;
  margin-bottom: 6rpx;
}

.log-location {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 6rpx;
  font-weight: 500;
}

.back-text {
  font-size: 26rpx;
  color: #333;
}
</style>