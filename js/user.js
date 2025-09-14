// 用户小程序JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    initializeUserApp();
    initializeNavigation();
    initializeBooking();
});

function initializeUserApp() {
    // 初始化用户小程序
    console.log('用户小程序初始化完成');
    
    // 添加页面加载动画
    document.body.classList.add('fade-in-up');
    
    // 初始化底部导航
    initializeBottomNavigation();
    
    // 初始化用户数据
    setTimeout(() => {
        initializeUserData();
    }, 500);
}

function initializeBottomNavigation() {
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有活动状态
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // 添加当前活动状态
            this.classList.add('active');
        });
    });
}

function initializeNavigation() {
    // 初始化页面切换
    window.showHome = showHome;
    window.showVenueDetail = showVenueDetail;
    window.showBookingForm = showBookingForm;
    window.showOrders = showOrders;
    window.showProfile = showProfile;
}

function showHome() {
    showSection('home');
    updateBottomNav('home');
}

function showVenueDetail(venueId = 'venue1') {
    showSection('venue-detail');
    updateBottomNav('home');
    
    // 根据venueId加载场馆详情
    loadVenueDetail(venueId);
}

function showBookingForm() {
    showSection('booking');
    updateBottomNav('home');
}

function showOrders() {
    showSection('orders');
    updateBottomNav('orders');
}

function showProfile() {
    showSection('profile');
    updateBottomNav('profile');
}

function showSection(sectionId) {
    // 隐藏所有内容区域
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    // 显示目标区域
    const targetSection = document.getElementById(sectionId + '-section');
    if (targetSection) {
        targetSection.style.display = 'block';
        
        // 添加切换动画
        targetSection.classList.add('fade-in-up');
        setTimeout(() => {
            targetSection.classList.remove('fade-in-up');
        }, 300);
    }
}

function updateBottomNav(activeItem) {
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`.bottom-nav .nav-item[onclick*="${activeItem}"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
}

function loadVenueDetail(venueId) {
    // 模拟加载场馆详情
    const venueData = {
        'venue1': {
            name: '阳光羽毛球馆',
            address: '北京市朝阳区建国路88号',
            rating: 4.8,
            price: 60,
            features: ['8个场地', '免费停车', '空调', 'WiFi']
        },
        'venue2': {
            name: '活力羽毛球俱乐部',
            address: '上海市浦东新区世纪大道123号',
            rating: 4.5,
            price: 80,
            features: ['12个场地', 'VIP服务', '教练指导']
        }
    };
    
    const venue = venueData[venueId];
    if (venue) {
        // 更新场馆信息
        const venueName = document.querySelector('#venue-detail-section h5');
        const venueAddress = document.querySelector('#venue-detail-section .text-muted');
        const venuePrice = document.querySelector('#venue-detail-section .text-primary');
        
        if (venueName) venueName.textContent = venue.name;
        if (venueAddress) venueAddress.textContent = `北京市朝阳区建国路88号`;
        if (venuePrice) venuePrice.textContent = `¥${venue.price}/小时`;
    }
}

function initializeBooking() {
    // 初始化预订功能
    window.selectCourt = selectCourt;
    window.selectTimeSlot = selectTimeSlot;
}

let selectedCourt = null;
let selectedTimeSlot = null;

function selectCourt(courtId) {
    // 移除所有场地选中状态
    const courtCards = document.querySelectorAll('.court-card');
    courtCards.forEach(card => {
        card.classList.remove('selected');
    });
    
    // 添加选中状态
    const selectedCard = document.querySelector(`[onclick*="${courtId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
        selectedCourt = courtId;
        
        // 更新预订按钮状态
        updateBookingButton();
    }
}

function selectTimeSlot(timeSlot) {
    // 移除所有时间选中状态
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // 添加选中状态
    if (timeSlot.classList.contains('disabled')) {
        return;
    }
    
    timeSlot.classList.add('selected');
    selectedTimeSlot = timeSlot.textContent;
    
    // 更新预订按钮状态
    updateBookingButton();
}

function updateBookingButton() {
    const bookingButton = document.querySelector('#venue-detail-section .btn-primary');
    if (bookingButton) {
        if (selectedCourt && selectedTimeSlot) {
            bookingButton.disabled = false;
            bookingButton.textContent = '立即预订';
        } else {
            bookingButton.disabled = true;
            bookingButton.textContent = '请选择场地和时间';
        }
    }
}

// 预订表单提交
function submitBooking() {
    const form = document.querySelector('#booking-section form');
    if (form) {
        const formData = new FormData(form);
        const bookingData = Object.fromEntries(formData);
        
        // 验证数据
        if (!bookingData.contactName || !bookingData.contactPhone) {
            showError('请填写联系人姓名和电话');
            return;
        }
        
        if (!validatePhone(bookingData.contactPhone)) {
            showError('请输入正确的手机号');
            return;
        }
        
        const agreeTerms = document.getElementById('agreeTerms');
        if (!agreeTerms.checked) {
            showError('请同意预订条款');
            return;
        }
        
        // 模拟提交预订
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('预订成功！');
            
            // 跳转到订单页面
            setTimeout(() => {
                showOrders();
            }, 1000);
        }, 2000);
    }
}

// 支付订单
function payOrder(orderId) {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('支付成功！');
        
        // 更新订单状态
        const orderCard = document.querySelector(`[data-order-id="${orderId}"]`);
        if (orderCard) {
            const statusBadge = orderCard.querySelector('.badge');
            if (statusBadge) {
                statusBadge.textContent = '已支付';
                statusBadge.className = 'badge bg-success';
            }
        }
    }, 1500);
}

// 取消订单
function cancelOrder(orderId) {
    confirmAction('确定要取消这个订单吗？', () => {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('订单已取消');
            
            // 更新订单状态
            const orderCard = document.querySelector(`[data-order-id="${orderId}"]`);
            if (orderCard) {
                const statusBadge = orderCard.querySelector('.badge');
                if (statusBadge) {
                    statusBadge.textContent = '已取消';
                    statusBadge.className = 'badge bg-danger';
                }
            }
        }, 1000);
    });
}

// 评价场馆
function rateVenue(orderId) {
    const rating = prompt('请为场馆评分（1-5分）：');
    if (rating && rating >= 1 && rating <= 5) {
        const comment = prompt('请输入评价内容：');
        
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('评价提交成功');
        }, 1000);
    }
}

// 搜索场馆
function searchVenues() {
    const searchInput = document.querySelector('.search-section input');
    const dateSelect = document.querySelector('.search-section select');
    const timeSelect = document.querySelectorAll('.search-section select')[1];
    
    if (searchInput) {
        const searchTerm = searchInput.value.trim();
        const date = dateSelect ? dateSelect.value : '';
        const time = timeSelect ? timeSelect.value : '';
        
        if (!searchTerm && !date && !time) {
            showWarning('请输入搜索条件');
            return;
        }
        
        showLoading();
        setTimeout(() => {
            hideLoading();
            showInfo(`搜索条件: "${searchTerm}", 日期: ${date}, 时间: ${time}`);
        }, 500);
    }
}

// 收藏场馆
function favoriteVenue(venueId) {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('已添加到收藏');
    }, 500);
}

// 分享场馆
function shareVenue(venueId) {
    if (navigator.share) {
        navigator.share({
            title: '阳光羽毛球馆',
            text: '推荐一个很好的羽毛球馆',
            url: window.location.href
        });
    } else {
        // 复制链接到剪贴板
        navigator.clipboard.writeText(window.location.href).then(() => {
            showSuccess('链接已复制到剪贴板');
        });
    }
}

// 联系客服
function contactService() {
    const phone = '400-123-4567';
    if (confirm(`是否拨打客服电话：${phone}？`)) {
        window.location.href = `tel:${phone}`;
    }
}

// 本地存储工具
const Storage = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('存储失败:', e);
        }
    },
    
    get: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('读取失败:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('删除失败:', e);
        }
    },
    
    clear: function() {
        try {
            localStorage.clear();
        } catch (e) {
            console.error('清空失败:', e);
        }
    }
};

// 数据模拟
const userMockData = {
    venues: [
        { id: 'venue1', name: '阳光羽毛球馆', address: '北京市朝阳区建国路88号', rating: 4.8, price: 60, features: ['8个场地', '免费停车', '空调', 'WiFi'] },
        { id: 'venue2', name: '活力羽毛球俱乐部', address: '上海市浦东新区世纪大道123号', rating: 4.5, price: 80, features: ['12个场地', 'VIP服务', '教练指导'] }
    ],
    orders: [
        { id: 'ORD20240115001', venue: '阳光羽毛球馆', court: '场地A', time: '2024-01-15 09:00-11:00', amount: 125, status: '已完成' },
        { id: 'ORD20240115002', venue: '活力羽毛球俱乐部', court: '场地B', time: '2024-01-15 16:00-18:00', amount: 165, status: '待支付' }
    ],
    user: {
        name: '张三',
        phone: '138****1234',
        avatar: '../images/avatar-placeholder.svg'
    }
};

// 搜索功能增强
function searchVenues() {
    const searchInput = document.querySelector('.search-section input');
    const dateSelect = document.querySelector('.search-section select');
    const timeSelect = document.querySelectorAll('.search-section select')[1];
    
    if (searchInput) {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const date = dateSelect ? dateSelect.value : '';
        const time = timeSelect ? timeSelect.value : '';
        
        if (!searchTerm && !date && !time) {
            showWarning('请输入搜索条件');
            return;
        }
        
        let filteredVenues = userMockData.venues;
        
        if (searchTerm) {
            filteredVenues = filteredVenues.filter(venue => 
                venue.name.toLowerCase().includes(searchTerm) || 
                venue.address.toLowerCase().includes(searchTerm)
            );
        }
        
        // 更新场馆列表显示
        updateVenueList(filteredVenues);
        showInfo(`找到 ${filteredVenues.length} 个场馆`);
    }
}

function updateVenueList(venues) {
    const venueContainer = document.querySelector('#home-section .row.g-3');
    if (venueContainer) {
        venueContainer.innerHTML = venues.map(venue => `
            <div class="col-12">
                <div class="venue-card" onclick="showVenueDetail('${venue.id}')">
                    <div class="venue-image">
                        <img src="../images/venue-card.svg" class="img-fluid rounded" alt="场馆图片">
                        <div class="venue-badge">
                            <span class="badge bg-success">营业中</span>
                        </div>
                    </div>
                    <div class="venue-info p-3">
                        <h6 class="fw-bold mb-1">${venue.name}</h6>
                        <p class="text-muted small mb-2">
                            <i class="fas fa-map-marker-alt me-1"></i>
                            ${venue.address}
                        </p>
                        <div class="d-flex justify-content-between align-items-center">
                            <div class="venue-rating">
                                <div class="text-warning">
                                    ${'★'.repeat(Math.floor(venue.rating))}${'☆'.repeat(5-Math.floor(venue.rating))}
                                </div>
                                <span class="text-muted small ms-1">${venue.rating}分</span>
                            </div>
                            <div class="venue-price">
                                <span class="text-primary fw-bold">¥${venue.price}/小时</span>
                            </div>
                        </div>
                        <div class="venue-features mt-2">
                            ${venue.features.map(feature => `<span class="badge bg-light text-dark me-1">${feature}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// 订单管理功能增强
function refreshOrderList() {
    const orderContainer = document.querySelector('.order-list');
    if (orderContainer) {
        orderContainer.innerHTML = userMockData.orders.map(order => `
            <div class="order-card mb-3">
                <div class="order-header p-3 border-bottom">
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="fw-bold">订单号：${order.id}</span>
                        <span class="badge ${order.status === '已完成' ? 'bg-success' : order.status === '待支付' ? 'bg-warning' : 'bg-info'}">${order.status}</span>
                    </div>
                    <p class="text-muted small mb-0">${order.time.split(' ')[0]} ${order.time.split(' ')[1].split('-')[0]}</p>
                </div>
                <div class="order-body p-3">
                    <div class="row">
                        <div class="col-8">
                            <h6 class="fw-bold mb-1">${order.venue}</h6>
                            <p class="text-muted small mb-1">${order.court}</p>
                            <p class="text-muted small mb-0">${order.time}</p>
                        </div>
                        <div class="col-4 text-end">
                            <p class="fw-bold text-primary mb-0">¥${order.amount}</p>
                        </div>
                    </div>
                </div>
                <div class="order-footer p-3 border-top">
                    <div class="d-flex justify-content-between">
                        ${order.status === '已完成' ? 
                            '<button class="btn btn-outline-primary btn-sm" onclick="rateVenue(\'' + order.id + '\')">评价</button>' : 
                            '<button class="btn btn-primary btn-sm" onclick="payOrder(\'' + order.id + '\')">立即支付</button>'
                        }
                        ${order.status === '待支付' ? 
                            '<button class="btn btn-outline-danger btn-sm" onclick="cancelOrder(\'' + order.id + '\')">取消订单</button>' : 
                            '<button class="btn btn-outline-secondary btn-sm" onclick="rebookOrder(\'' + order.id + '\')">再次预订</button>'
                        }
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// 个人中心功能增强
function updateProfileInfo() {
    const profileName = document.querySelector('#profile-section h5');
    const profilePhone = document.querySelector('#profile-section .text-muted');
    const profileAvatar = document.querySelector('#profile-section .profile-avatar img');
    
    if (profileName) profileName.textContent = userMockData.user.name;
    if (profilePhone) profilePhone.textContent = `手机号：${userMockData.user.phone}`;
    if (profileAvatar) profileAvatar.src = userMockData.user.avatar;
}

// 预订功能增强
function submitBooking() {
    const form = document.querySelector('#booking-section form');
    if (form) {
        const formData = new FormData(form);
        const bookingData = Object.fromEntries(formData);
        
        // 验证数据
        if (!bookingData.contactName || !bookingData.contactPhone) {
            showError('请填写联系人姓名和电话');
            return;
        }
        
        if (!validatePhone(bookingData.contactPhone)) {
            showError('请输入正确的手机号');
            return;
        }
        
        const agreeTerms = document.getElementById('agreeTerms');
        if (!agreeTerms.checked) {
            showError('请同意预订条款');
            return;
        }
        
        // 创建新订单
        const newOrder = {
            id: 'ORD' + Date.now(),
            venue: '阳光羽毛球馆',
            court: selectedCourt || '场地A',
            time: selectedTimeSlot || '09:00-11:00',
            amount: 125,
            status: '待支付'
        };
        
        userMockData.orders.unshift(newOrder);
        
        // 模拟提交预订
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('预订成功！');
            
            // 跳转到订单页面
            setTimeout(() => {
                showOrders();
            }, 1000);
        }, 2000);
    }
}

// 支付功能增强
function payOrder(orderId) {
    const order = userMockData.orders.find(o => o.id === orderId);
    if (order) {
        confirmAction(`确定要支付订单 ${orderId} 吗？金额：¥${order.amount}`, () => {
            showLoading();
            setTimeout(() => {
                hideLoading();
                order.status = '已完成';
                showSuccess('支付成功！');
                refreshOrderList();
            }, 1500);
        });
    }
}

// 取消订单功能增强
function cancelOrder(orderId) {
    const order = userMockData.orders.find(o => o.id === orderId);
    if (order) {
        confirmAction('确定要取消这个订单吗？', () => {
            showLoading();
            setTimeout(() => {
                hideLoading();
                order.status = '已取消';
                showSuccess('订单已取消');
                refreshOrderList();
            }, 1000);
        });
    }
}

// 评价功能增强
function rateVenue(orderId) {
    const order = userMockData.orders.find(o => o.id === orderId);
    if (order) {
        const rating = prompt('请为场馆评分（1-5分）：');
        if (rating && rating >= 1 && rating <= 5) {
            const comment = prompt('请输入评价内容：');
            if (comment && comment.trim()) {
                showLoading();
                setTimeout(() => {
                    hideLoading();
                    showSuccess('评价提交成功');
                }, 1000);
            }
        }
    }
}

// 再次预订功能
function rebookOrder(orderId) {
    const order = userMockData.orders.find(o => o.id === orderId);
    if (order) {
        showVenueDetail('venue1');
        showInfo('已为您跳转到预订页面');
    }
}

// 个人中心菜单功能
function showUserProfile() {
    showProfile();
}

function showUserOrders() {
    showOrders();
}

function showUserReviews() {
    showInfo('我的评价功能开发中...');
}

function showUserFavorites() {
    showInfo('我的收藏功能开发中...');
}

function showUserWallet() {
    showInfo('我的钱包功能开发中...');
}

function showUserSettings() {
    showInfo('设置功能开发中...');
}

function showUserHelp() {
    showInfo('帮助中心功能开发中...');
}

// 初始化用户数据
function initializeUserData() {
    updateVenueList(userMockData.venues);
    refreshOrderList();
    updateProfileInfo();
}


// 显示加载状态
function showLoading() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.className = 'loading-overlay';
    loadingOverlay.innerHTML = '<div class="loading-spinner"></div>';
    loadingOverlay.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255,255,255,0.8); display: flex; align-items: center; justify-content: center; z-index: 9999;';
    document.body.appendChild(loadingOverlay);
}

// 隐藏加载状态
function hideLoading() {
    const loadingOverlay = document.querySelector('.loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.remove();
    }
}

// 显示成功消息
function showSuccess(message) {
    showAlert(message, 'success');
}

// 显示错误消息
function showError(message) {
    showAlert(message, 'danger');
}

// 显示警告消息
function showWarning(message) {
    showAlert(message, 'warning');
}

// 显示信息消息
function showInfo(message) {
    showAlert(message, 'info');
}

// 通用消息显示函数
function showAlert(message, type = 'info') {
    const alertContainer = document.createElement('div');
    alertContainer.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertContainer.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertContainer.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertContainer);
    
    // 自动移除
    setTimeout(() => {
        if (alertContainer.parentNode) {
            alertContainer.remove();
        }
    }, 5000);
}

// 确认对话框
function confirmAction(message, callback) {
    if (confirm(message)) {
        callback();
    }
}

// 验证手机号
function validatePhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
}

// 导出全局函数
window.submitBooking = submitBooking;
window.payOrder = payOrder;
window.cancelOrder = cancelOrder;
window.rateVenue = rateVenue;
window.searchVenues = searchVenues;
window.favoriteVenue = favoriteVenue;
window.shareVenue = shareVenue;
window.contactService = contactService;
window.rebookOrder = rebookOrder;
window.showUserProfile = showUserProfile;
window.showUserOrders = showUserOrders;
window.showUserReviews = showUserReviews;
window.showUserFavorites = showUserFavorites;
window.showUserWallet = showUserWallet;
window.showUserSettings = showUserSettings;
window.showUserHelp = showUserHelp;
window.initializeUserData = initializeUserData;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.showSuccess = showSuccess;
window.showError = showError;
window.showWarning = showWarning;
window.showInfo = showInfo;
window.confirmAction = confirmAction;
window.validatePhone = validatePhone;
window.Storage = Storage;

// 用户端场地排布功能
let currentCourtView = 'layout';
let selectedCourtId = null;

// 切换场地视图
function toggleCourtView(mode) {
    currentCourtView = mode;
    
    const layoutView = document.getElementById('court-layout-view');
    const listView = document.getElementById('court-list-view');
    const layoutBtn = document.getElementById('layoutViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    
    if (mode === 'layout') {
        layoutView.style.display = 'block';
        listView.style.display = 'none';
        layoutBtn.classList.add('btn-primary');
        layoutBtn.classList.remove('btn-outline-primary');
        listBtn.classList.add('btn-outline-secondary');
        listBtn.classList.remove('btn-secondary');
        initializeUserCourtLayout();
    } else {
        layoutView.style.display = 'none';
        listView.style.display = 'block';
        listBtn.classList.add('btn-secondary');
        listBtn.classList.remove('btn-outline-secondary');
        layoutBtn.classList.add('btn-outline-primary');
        layoutBtn.classList.remove('btn-primary');
    }
}

// 初始化用户端场地排布
function initializeUserCourtLayout() {
    const canvas = document.querySelector('.layout-canvas-user');
    if (!canvas) return;
    
    // 清空画布
    canvas.innerHTML = '';
    
    // 模拟场地数据（实际应该从商家端获取）
    const userCourtData = [
        { id: 'A01', name: '场地A', type: 'standard', status: 'available', position: { x: 50, y: 50 }, price: 60 },
        { id: 'A02', name: '场地B', type: 'standard', status: 'occupied', position: { x: 200, y: 50 }, price: 60 },
        { id: 'A03', name: '场地C', type: 'vip', status: 'available', position: { x: 350, y: 50 }, price: 80 },
        { id: 'A04', name: '训练场1', type: 'training', status: 'available', position: { x: 50, y: 150 }, price: 70 },
        { id: 'A05', name: '比赛场', type: 'competition', status: 'maintenance', position: { x: 200, y: 150 }, price: 100 }
    ];
    
    // 渲染场地
    userCourtData.forEach(court => {
        createUserCourtElement(court);
    });
}

// 创建用户端场地元素
function createUserCourtElement(court) {
    const canvas = document.querySelector('.layout-canvas-user');
    const courtElement = document.createElement('div');
    
    courtElement.className = `court-item-user ${court.type} ${court.status}`;
    courtElement.id = `user-court-${court.id}`;
    courtElement.style.left = `${court.position.x}px`;
    courtElement.style.top = `${court.position.y}px`;
    
    const statusText = {
        'available': '可用',
        'occupied': '使用中',
        'maintenance': '维护中'
    };
    
    courtElement.innerHTML = `
        <div class="court-info-user">
            <div class="court-name-user">${court.name}</div>
            <div class="court-status-user ${court.status}">${statusText[court.status] || court.status}</div>
        </div>
    `;
    
    // 添加点击事件
    courtElement.addEventListener('click', () => {
        if (court.status === 'available') {
            selectUserCourt(court.id);
        } else {
            showWarning(`场地${court.name}当前${statusText[court.status]}，无法选择`);
        }
    });
    
    canvas.appendChild(courtElement);
}

// 选择用户场地
function selectUserCourt(courtId) {
    // 移除之前的选择
    document.querySelectorAll('.court-item-user').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 选择当前场地
    const courtElement = document.getElementById(`user-court-${courtId}`);
    courtElement.classList.add('selected');
    selectedCourtId = courtId;
    
    // 显示场地详情和预订选项
    showCourtBookingOptions(courtId);
}

// 显示场地预订选项
function showCourtBookingOptions(courtId) {
    const courtData = {
        'A01': { name: '场地A', price: 60, type: '标准场地' },
        'A02': { name: '场地B', price: 60, type: '标准场地' },
        'A03': { name: '场地C', price: 80, type: 'VIP场地' },
        'A04': { name: '训练场1', price: 70, type: '训练场地' },
        'A05': { name: '比赛场', price: 100, type: '比赛场地' }
    };
    
    const court = courtData[courtId];
    if (!court) return;
    
    // 创建预订选项面板
    const bookingPanel = document.createElement('div');
    bookingPanel.className = 'booking-panel mt-3 p-3 bg-light rounded';
    bookingPanel.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-2">
            <h6 class="mb-0">${court.name} - ${court.type}</h6>
            <span class="text-primary fw-bold">¥${court.price}/小时</span>
        </div>
        <div class="row g-2">
            <div class="col-6">
                <button class="btn btn-outline-primary btn-sm w-100" onclick="showTimeSlots('${courtId}')">
                    <i class="fas fa-clock me-1"></i>选择时间
                </button>
            </div>
            <div class="col-6">
                <button class="btn btn-primary btn-sm w-100" onclick="quickBook('${courtId}')">
                    <i class="fas fa-calendar-plus me-1"></i>快速预订
                </button>
            </div>
        </div>
    `;
    
    // 移除之前的预订面板
    const existingPanel = document.querySelector('.booking-panel');
    if (existingPanel) {
        existingPanel.remove();
    }
    
    // 添加到场地排布容器后面
    const layoutContainer = document.querySelector('.court-layout-container');
    layoutContainer.appendChild(bookingPanel);
}

// 显示时间段选择
function showTimeSlots(courtId) {
    const timeSlots = [
        { time: '09:00-11:00', available: true },
        { time: '11:00-13:00', available: false },
        { time: '14:00-16:00', available: true },
        { time: '16:00-18:00', available: true },
        { time: '18:00-20:00', available: false },
        { time: '20:00-22:00', available: true }
    ];
    
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">选择时间段</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="time-slots">
                        ${timeSlots.map(slot => `
                            <div class="time-slot ${slot.available ? 'available' : 'unavailable'}" 
                                 onclick="${slot.available ? `bookTimeSlot('${courtId}', '${slot.time}')` : ''}">
                                <span class="time">${slot.time}</span>
                                <span class="status">${slot.available ? '可预订' : '已预订'}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    modal.addEventListener('hidden.bs.modal', () => {
        document.body.removeChild(modal);
    });
}

// 预订时间段
function bookTimeSlot(courtId, timeSlot) {
    const courtData = {
        'A01': { name: '场地A', price: 60 },
        'A02': { name: '场地B', price: 60 },
        'A03': { name: '场地C', price: 80 },
        'A04': { name: '训练场1', price: 70 },
        'A05': { name: '比赛场', price: 100 }
    };
    
    const court = courtData[courtId];
    const duration = 2; // 默认2小时
    const totalPrice = court.price * duration;
    
    confirmAction(`确定预订${court.name} ${timeSlot}吗？\n费用：¥${totalPrice}`, () => {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('预订成功！');
            // 更新场地状态
            updateCourtStatus(courtId, 'occupied');
        }, 1500);
    });
}

// 快速预订
function quickBook(courtId) {
    const courtData = {
        'A01': { name: '场地A', price: 60 },
        'A02': { name: '场地B', price: 60 },
        'A03': { name: '场地C', price: 80 },
        'A04': { name: '训练场1', price: 70 },
        'A05': { name: '比赛场', price: 100 }
    };
    
    const court = courtData[courtId];
    const now = new Date();
    const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
    const timeSlot = `${nextHour.getHours().toString().padStart(2, '0')}:00-${(nextHour.getHours() + 2).toString().padStart(2, '0')}:00`;
    
    confirmAction(`快速预订${court.name} ${timeSlot}吗？\n费用：¥${court.price * 2}`, () => {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('快速预订成功！');
            updateCourtStatus(courtId, 'occupied');
        }, 1500);
    });
}

// 更新场地状态
function updateCourtStatus(courtId, status) {
    const courtElement = document.getElementById(`user-court-${courtId}`);
    if (courtElement) {
        courtElement.className = courtElement.className.replace(/available|occupied|maintenance/g, status);
        
        const statusElement = courtElement.querySelector('.court-status-user');
        if (statusElement) {
            const statusText = {
                'available': '可用',
                'occupied': '使用中',
                'maintenance': '维护中'
            };
            statusElement.textContent = statusText[status] || status;
            statusElement.className = `court-status-user ${status}`;
        }
    }
}

// 导出新的全局函数
window.toggleCourtView = toggleCourtView;
window.selectUserCourt = selectUserCourt;
window.showTimeSlots = showTimeSlots;
window.bookTimeSlot = bookTimeSlot;
window.quickBook = quickBook;

// 智能推荐功能
function refreshRecommendations() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        
        // 模拟推荐更新
        const recommendations = [
            {
                venue: '阳光羽毛球馆',
                reason: '您经常预订的场馆，距离您1.2公里',
                distance: '1.2公里',
                match: 95
            },
            {
                venue: '活力羽毛球俱乐部',
                reason: '评分4.5分，价格优惠20%',
                distance: '2.1公里',
                match: 88
            }
        ];
        
        updateRecommendations(recommendations);
        showSuccess('推荐已更新');
    }, 1000);
}

// 更新推荐显示
function updateRecommendations(recommendations) {
    const cards = document.querySelectorAll('.venue-card');
    cards.forEach((card, index) => {
        if (recommendations[index]) {
            const rec = recommendations[index];
            const reasonElement = card.querySelector('.venue-recommendation-reason small');
            if (reasonElement) {
                reasonElement.innerHTML = `<i class="fas fa-thumbs-up me-1"></i>${rec.reason}`;
            }
        }
    });
}

// 个性化推荐设置
function customizeRecommendations() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">个性化推荐设置</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <label class="form-label">偏好距离</label>
                        <select class="form-select">
                            <option>1公里内</option>
                            <option>3公里内</option>
                            <option>5公里内</option>
                            <option>不限距离</option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">价格偏好</label>
                        <select class="form-select">
                            <option>经济实惠</option>
                            <option>性价比高</option>
                            <option>高端品质</option>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">设施偏好</label>
                        <div class="form-check">
                            <input class="form-check-input" type="checkbox" id="parking" checked>
                            <label class="form-check-label" for="parking">免费停车</label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="checkbox" id="aircon" checked>
                            <label class="form-check-label" for="aircon">空调</label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="checkbox" id="wifi">
                            <label class="form-check-label" for="wifi">WiFi</label>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
                    <button type="button" class="btn btn-primary" onclick="saveRecommendationSettings()">保存设置</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    modal.addEventListener('hidden.bs.modal', () => {
        document.body.removeChild(modal);
    });
}

// 保存推荐设置
function saveRecommendationSettings() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('个性化设置已保存');
        bootstrap.Modal.getInstance(document.querySelector('.modal')).hide();
    }, 1000);
}

// 快速预订功能
function quickBookNow() {
    // 获取当前时间和下一个可用时段
    const now = new Date();
    const nextHour = new Date(now.getTime() + 60 * 60 * 1000);
    const timeSlot = `${nextHour.getHours().toString().padStart(2, '0')}:00-${(nextHour.getHours() + 2).toString().padStart(2, '0')}:00`;
    
    // 显示快速预订确认
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">快速预订</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="text-center mb-3">
                        <i class="fas fa-bolt text-warning" style="font-size: 2rem;"></i>
                    </div>
                    <h6 class="text-center mb-3">为您找到最近的可用场地</h6>
                    <div class="venue-quick-info p-3 bg-light rounded mb-3">
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <h6 class="mb-1">阳光羽毛球馆 - 场地A</h6>
                                <small class="text-muted">距离您1.2公里</small>
                            </div>
                            <div class="text-end">
                                <div class="fw-bold text-primary">¥60/小时</div>
                                <small class="text-muted">2小时</small>
                            </div>
                        </div>
                        <div class="mt-2">
                            <small class="text-success">
                                <i class="fas fa-clock me-1"></i>
                                时间：${timeSlot}
                            </small>
                        </div>
                    </div>
                    <div class="d-flex justify-content-between fw-bold">
                        <span>总计：</span>
                        <span class="text-primary">¥120</span>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">取消</button>
                    <button type="button" class="btn btn-primary" onclick="confirmQuickBook()">确认预订</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    
    modal.addEventListener('hidden.bs.modal', () => {
        document.body.removeChild(modal);
    });
}

// 确认快速预订
function confirmQuickBook() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('快速预订成功！');
        bootstrap.Modal.getInstance(document.querySelector('.modal')).hide();
        
        // 跳转到订单页面
        setTimeout(() => {
            showOrders();
        }, 1000);
    }, 1500);
}

// 预订明天
function bookForTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    
    showInfo(`跳转到明天(${tomorrowStr})的预订页面`);
    // 这里可以跳转到明天的预订页面
}

// 增强搜索功能
function searchVenuesEnhanced() {
    const searchInput = document.getElementById('search-input');
    const dateSelect = document.getElementById('date-select');
    const timeSelect = document.getElementById('time-select');
    
    if (searchInput) {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const date = dateSelect ? dateSelect.value : '';
        const time = timeSelect ? timeSelect.value : '';
        
        if (!searchTerm && !date && !time) {
            showWarning('请输入搜索条件');
            return;
        }
        
        showLoading();
        setTimeout(() => {
            hideLoading();
            
            // 模拟搜索结果
            const searchResults = [
                {
                    name: '阳光羽毛球馆',
                    address: '北京市朝阳区建国路88号',
                    rating: 4.8,
                    price: 60,
                    distance: '1.2公里',
                    available: true
                },
                {
                    name: '活力羽毛球俱乐部',
                    address: '上海市浦东新区世纪大道123号',
                    rating: 4.5,
                    price: 80,
                    distance: '2.1公里',
                    available: true
                }
            ];
            
            updateSearchResults(searchResults);
            showInfo(`找到 ${searchResults.length} 个符合条件的场馆`);
        }, 500);
    }
}

// 更新搜索结果
function updateSearchResults(results) {
    const venueContainer = document.querySelector('#home-section .row.g-3');
    if (venueContainer) {
        venueContainer.innerHTML = results.map(venue => `
            <div class="col-12">
                <div class="venue-card" onclick="showVenueDetail('${venue.name}')">
                    <div class="venue-image">
                        <img src="../images/venue-card.svg" class="img-fluid rounded" alt="场馆图片">
                        <div class="venue-badge">
                            <span class="badge ${venue.available ? 'bg-success' : 'bg-danger'}">${venue.available ? '营业中' : '已满'}</span>
                        </div>
                    </div>
                    <div class="venue-info p-3">
                        <h6 class="fw-bold mb-1">${venue.name}</h6>
                        <p class="text-muted small mb-2">
                            <i class="fas fa-map-marker-alt me-1"></i>
                            ${venue.address}
                        </p>
                        <div class="d-flex justify-content-between align-items-center">
                            <div class="venue-rating">
                                <div class="text-warning">
                                    ${'★'.repeat(Math.floor(venue.rating))}${'☆'.repeat(5-Math.floor(venue.rating))}
                                </div>
                                <span class="text-muted small ms-1">${venue.rating}分</span>
                            </div>
                            <div class="venue-price">
                                <span class="text-primary fw-bold">¥${venue.price}/小时</span>
                            </div>
                        </div>
                        <div class="venue-features mt-2">
                            <span class="badge bg-light text-dark me-1">距离${venue.distance}</span>
                            <span class="badge bg-light text-dark me-1">免费停车</span>
                            <span class="badge bg-light text-dark">空调</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// 订单管理功能
function loadMoreOrders() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        
        // 模拟加载更多订单
        const orderContainer = document.querySelector('.order-list');
        const newOrder = document.createElement('div');
        newOrder.className = 'order-card mb-3';
        newOrder.innerHTML = `
            <div class="order-header p-3 border-bottom">
                <div class="d-flex justify-content-between align-items-center">
                    <span class="fw-bold">订单号：ORD20240110001</span>
                    <span class="badge bg-success">已完成</span>
                </div>
                <p class="text-muted small mb-0">2024-01-10 14:00</p>
            </div>
            <div class="order-body p-3">
                <div class="row">
                    <div class="col-8">
                        <h6 class="fw-bold mb-1">阳光羽毛球馆</h6>
                        <p class="text-muted small mb-1">场地C</p>
                        <p class="text-muted small mb-0">2024-01-10 14:00-16:00</p>
                    </div>
                    <div class="col-4 text-end">
                        <p class="fw-bold text-primary mb-0">¥110</p>
                    </div>
                </div>
            </div>
            <div class="order-footer p-3 border-top">
                <div class="d-flex justify-content-between">
                    <button class="btn btn-outline-primary btn-sm" onclick="rebookOrder('ORD20240110001')">再次预订</button>
                    <button class="btn btn-outline-secondary btn-sm" onclick="rateVenue('ORD20240110001')">评价</button>
                </div>
            </div>
        `;
        
        // 插入到加载更多按钮之前
        const loadMoreBtn = document.querySelector('.order-list .text-center');
        orderContainer.insertBefore(newOrder, loadMoreBtn);
        
        showSuccess('已加载更多订单');
    }, 1000);
}

function viewOrderDetail(orderId) {
    showInfo(`查看订单详情：${orderId}`);
    // 这里可以跳转到订单详情页面
}

function filterOrdersByStatus(status) {
    const orderCards = document.querySelectorAll('.order-card');
    const tabs = document.querySelectorAll('.order-tabs .btn');
    
    // 更新标签状态
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // 过滤订单
    orderCards.forEach(card => {
        const badge = card.querySelector('.badge');
        if (status === 'all' || badge.textContent.includes(getStatusText(status))) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function getStatusText(status) {
    const statusMap = {
        'all': '全部',
        'pending': '待支付',
        'booked': '已预订',
        'completed': '已完成'
    };
    return statusMap[status] || '全部';
}

// 订单标签切换
function switchOrderTab(status) {
    const tabs = document.querySelectorAll('.order-tabs .btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    filterOrdersByStatus(status);
}

// 导出新的全局函数
window.loadMoreOrders = loadMoreOrders;
window.viewOrderDetail = viewOrderDetail;
window.filterOrdersByStatus = filterOrdersByStatus;
window.switchOrderTab = switchOrderTab;

// 为时间选择按钮添加事件监听
document.addEventListener('DOMContentLoaded', function() {
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            selectTimeSlot(this);
        });
    });
    
    // 为预订表单添加提交事件
    const bookingForm = document.querySelector('#booking-section form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitBooking();
        });
    }
});
