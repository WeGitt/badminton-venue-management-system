// 商家后台JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    console.log('商家后台页面加载完成');
    initializeMerchant();
    initializeCharts();
    initializeModals();
    
    // 延迟初始化导航，确保所有元素都已加载
    setTimeout(() => {
        initializeNavigation();
    }, 200);
});

function initializeMerchant() {
    // 初始化商家后台
    console.log('商家后台初始化完成');
    
    // 添加页面加载动画
    document.body.classList.add('fade-in-up');
    
    // 初始化商家数据
    setTimeout(() => {
        initializeMerchantData();
    }, 500);
}

function initializeCharts() {
    // 检查Chart.js是否加载
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js未加载，跳过图表初始化');
        return;
    }
    
    // 预订趋势图表
    const bookingTrendCtx = document.getElementById('bookingTrendChart');
    if (bookingTrendCtx) {
        new Chart(bookingTrendCtx, {
            type: 'line',
            data: {
                labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
                datasets: [{
                    label: '预订数量',
                    data: [25, 30, 35, 40, 45, 60, 55],
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 2,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        display: true,
                        grid: {
                            display: true
                        }
                    },
                    y: {
                        beginAtZero: true,
                        display: true,
                        grid: {
                            display: true
                        }
                    }
                },
                layout: {
                    padding: {
                        top: 10,
                        bottom: 10,
                        left: 10,
                        right: 10
                    }
                }
            }
        });
    }

    // 场地使用率图表
    const courtUsageCtx = document.getElementById('courtUsageChart');
    if (courtUsageCtx) {
        new Chart(courtUsageCtx, {
            type: 'doughnut',
            data: {
                labels: ['已预订', '可用', '维护中'],
                datasets: [{
                    data: [60, 30, 10],
                    backgroundColor: [
                        '#28a745',
                        '#6c757d',
                        '#dc3545'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // 收入统计图表
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '收入',
                    data: [25000, 30000, 35000, 40000, 45000, 50000],
                    backgroundColor: '#28a745'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '¥' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    // 订单统计图表
    const orderCtx = document.getElementById('orderChart');
    if (orderCtx) {
        new Chart(orderCtx, {
            type: 'bar',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '订单数量',
                    data: [200, 250, 300, 350, 400, 450],
                    backgroundColor: '#17a2b8'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

function initializeNavigation() {
    console.log('开始初始化商家后台导航...');
    
    // 立即执行，不延迟
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    console.log('找到导航链接数量:', navLinks.length);
    
    if (navLinks.length === 0) {
        console.error('未找到导航链接，请检查HTML结构');
        return;
    }
    
    // 清除所有活动状态
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // 为每个导航链接添加点击事件
    navLinks.forEach((link, index) => {
        const section = link.getAttribute('data-section');
        console.log(`导航链接 ${index}: ${section}`);
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('点击导航:', section);
            
            // 移除所有活动状态
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // 添加当前活动状态
            this.classList.add('active');
            
            // 显示对应内容区域
            if (section) {
                showSection(section);
            }
        });
    });
    
    // 设置默认活动状态
    const firstNavLink = navLinks[0];
    if (firstNavLink) {
        firstNavLink.classList.add('active');
        const defaultSection = firstNavLink.getAttribute('data-section');
        if (defaultSection) {
            showSection(defaultSection);
        }
    }
    
    console.log('商家后台导航初始化完成');
}

function showSection(sectionId) {
    console.log('切换到区域:', sectionId);
    
    // 隐藏所有内容区域
    const sections = document.querySelectorAll('.content-section');
    console.log('找到内容区域数量:', sections.length);
    
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    // 显示目标区域
    const targetSection = document.getElementById(sectionId + '-section');
    console.log('目标区域元素:', targetSection);
    
    if (targetSection) {
        targetSection.style.display = 'block';
        
        // 更新页面标题
        const pageTitle = document.getElementById('page-title');
        if (pageTitle) {
            const sectionNames = {
                'dashboard': '仪表盘',
                'venue-info': '场馆信息',
                'courts': '场地管理',
                'bookings': '预订管理',
                'reviews': '评价管理',
                'finance': '财务管理',
                'settings': '设置'
            };
            pageTitle.textContent = sectionNames[sectionId] || '商家后台';
        }
        
        console.log('成功切换到区域:', sectionId);
    } else {
        console.error('未找到目标区域:', sectionId + '-section');
    }
}

function initializeModals() {
    // 初始化模态框
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('shown.bs.modal', function() {
            // 模态框显示时的处理
            const form = this.querySelector('form');
            if (form) {
                form.reset();
            }
        });
    });
}

// 场地管理功能
function addCourt() {
    const form = document.querySelector('#addCourtModal form');
    if (form) {
        const formData = new FormData(form);
        const courtData = Object.fromEntries(formData);
        
        // 验证数据
        if (!courtData.courtNumber || !courtData.courtName || !courtData.price) {
            showError('请填写所有必填字段');
            return;
        }
        
        // 模拟添加场地
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('场地添加成功');
            bootstrap.Modal.getInstance(document.getElementById('addCourtModal')).hide();
            form.reset();
        }, 1000);
    }
}

// 编辑场馆信息
function editVenue() {
    const form = document.querySelector('#editVenueModal form');
    if (form) {
        const formData = new FormData(form);
        const venueData = Object.fromEntries(formData);
        
        // 验证数据
        if (!venueData.name || !venueData.address || !venueData.phone) {
            showError('请填写所有必填字段');
            return;
        }
        
        // 模拟保存场馆信息
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('场馆信息保存成功');
            bootstrap.Modal.getInstance(document.getElementById('editVenueModal')).hide();
        }, 1000);
    }
}

// 处理预订
function processBooking(bookingId, action) {
    const actions = {
        'confirm': '确认',
        'cancel': '取消',
        'complete': '完成'
    };
    
    confirmAction(`确定要${actions[action]}这个预订吗？`, () => {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess(`预订${actions[action]}成功`);
        }, 1000);
    });
}

// 回复评价
function replyReview(reviewId) {
    const reply = prompt('请输入回复内容：');
    if (reply && reply.trim()) {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('回复成功');
        }, 1000);
    }
}

// 上传图片
function uploadImage() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            showLoading();
            setTimeout(() => {
                hideLoading();
                showSuccess('图片上传成功');
            }, 1000);
        }
    };
    input.click();
}

// 保存设置
function saveSettings() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('设置保存成功');
    }, 1000);
}

// 导出财务报告
function exportFinanceReport() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('财务报告导出成功');
    }, 1000);
}

// 查看预订详情
function viewBookingDetails(bookingId) {
    // 模拟获取预订详情
    showLoading();
    setTimeout(() => {
        hideLoading();
        showInfo(`预订详情 - 订单号: ${bookingId}`);
    }, 500);
}

// 场地状态切换
function toggleCourtStatus(courtId, currentStatus) {
    const newStatus = currentStatus === 'available' ? 'maintenance' : 'available';
    const statusText = newStatus === 'available' ? '可用' : '维护中';
    
    confirmAction(`确定要将场地状态改为${statusText}吗？`, () => {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess(`场地状态已改为${statusText}`);
        }, 1000);
    });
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
const merchantMockData = {
    bookings: [
        { id: 1, time: '09:00-11:00', court: '场地A', user: '张三', duration: '2小时', amount: 120, status: '进行中' },
        { id: 2, time: '11:00-13:00', court: '场地B', user: '李四', duration: '2小时', amount: 120, status: '待开始' },
        { id: 3, time: '14:00-16:00', court: '场地C', user: '王五', duration: '2小时', amount: 120, status: '已预订' }
    ],
    courts: [
        { id: 'A01', name: '场地A', type: 'standard', price: 60, status: 'available', position: { x: 50, y: 50 } },
        { id: 'A02', name: '场地B', type: 'standard', price: 60, status: 'maintenance', position: { x: 200, y: 50 } },
        { id: 'A03', name: '场地C', type: 'vip', price: 80, status: 'available', position: { x: 350, y: 50 } },
        { id: 'A04', name: '训练场1', type: 'training', price: 70, status: 'available', position: { x: 50, y: 150 } },
        { id: 'A05', name: '比赛场', type: 'competition', price: 100, status: 'occupied', position: { x: 200, y: 150 } }
    ],
    layout: {
        canvasWidth: 800,
        canvasHeight: 400,
        gridSize: 20
    },
    reviews: [
        { id: 1, user: '张三', rating: 5, content: '场地很好，服务也很棒！', time: '2024-01-15' },
        { id: 2, user: '李四', rating: 4, content: '环境不错，就是价格有点贵', time: '2024-01-14' }
    ],
    orders: [
        { id: 'ORD20240115001', user: '张三', venue: '阳光羽毛球馆', time: '2024-01-15 09:00-11:00', amount: 120, status: '已完成' },
        { id: 'ORD20240115002', user: '李四', venue: '阳光羽毛球馆', time: '2024-01-15 11:00-13:00', amount: 120, status: '进行中' },
        { id: 'ORD20240115003', user: '王五', venue: '阳光羽毛球馆', time: '2024-01-15 14:00-16:00', amount: 160, status: '待开始' }
    ]
};

// 场地管理功能增强
function editCourt(courtId) {
    const court = merchantMockData.courts.find(c => c.id === courtId);
    if (court) {
        const newName = prompt('修改场地名称:', court.name);
        if (newName && newName.trim()) {
            court.name = newName.trim();
            showSuccess('场地信息修改成功');
            refreshCourtTable();
        }
    }
}

function deleteCourt(courtId) {
    const court = merchantMockData.courts.find(c => c.id === courtId);
    if (court) {
        confirmAction(`确定要删除场地"${court.name}"吗？`, () => {
            const index = merchantMockData.courts.findIndex(c => c.id === courtId);
            if (index > -1) {
                merchantMockData.courts.splice(index, 1);
                showSuccess('场地删除成功');
                refreshCourtTable();
            }
        });
    }
}

function refreshCourtTable() {
    const tbody = document.querySelector('#courts-section tbody');
    if (tbody) {
        tbody.innerHTML = merchantMockData.courts.map(court => `
            <tr>
                <td>${court.id}</td>
                <td>${court.name}</td>
                <td>${court.type}</td>
                <td>¥${court.price}</td>
                <td><span class="badge ${court.status === 'available' ? 'bg-success' : 'bg-warning'}">${court.status === 'available' ? '可用' : '维护中'}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="editCourt('${court.id}')">编辑</button>
                    <button class="btn btn-sm btn-outline-warning me-1" onclick="toggleCourtStatus('${court.id}', '${court.status}')">设置</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteCourt('${court.id}')">删除</button>
                </td>
            </tr>
        `).join('');
    }
}

// 预订管理功能增强
function refreshBookingTable() {
    const tbody = document.querySelector('#bookings-section tbody');
    if (tbody) {
        tbody.innerHTML = merchantMockData.bookings.map(booking => `
            <tr>
                <td>${booking.time}</td>
                <td>${booking.court}</td>
                <td>${booking.user}</td>
                <td>${booking.duration}</td>
                <td>¥${booking.amount}</td>
                <td><span class="badge ${booking.status === '进行中' ? 'bg-success' : booking.status === '待开始' ? 'bg-info' : 'bg-warning'}">${booking.status}</span></td>
            </tr>
        `).join('');
    }
}

function refreshOrderTable() {
    const tbody = document.querySelector('#bookings-section .table-responsive tbody');
    if (tbody) {
        tbody.innerHTML = merchantMockData.orders.map(order => `
            <tr>
                <td>${order.time}</td>
                <td>${order.venue}</td>
                <td>${order.user}</td>
                <td>${order.time}</td>
                <td>¥${order.amount}</td>
                <td><span class="badge ${order.status === '已完成' ? 'bg-success' : order.status === '进行中' ? 'bg-warning' : 'bg-info'}">${order.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="viewBookingDetails('${order.id}')">查看</button>
                </td>
            </tr>
        `).join('');
    }
}

// 评价管理功能增强
function refreshReviewTable() {
    const tbody = document.querySelector('#reviews-section tbody');
    if (tbody) {
        tbody.innerHTML = merchantMockData.reviews.map(review => `
            <tr>
                <td>${review.user}</td>
                <td>
                    <div class="text-warning">
                        ${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}
                    </div>
                </td>
                <td>${review.content}</td>
                <td>${review.time}</td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="replyReview(${review.id})">回复</button>
                </td>
            </tr>
        `).join('');
    }
}

// 财务管理功能增强
function refreshFinanceTable() {
    const tbody = document.querySelector('#finance-section tbody');
    if (tbody) {
        const financeData = [
            { date: '2024-01-15', orders: 25, total: 3000, platform: 150, actual: 2850 },
            { date: '2024-01-14', orders: 22, total: 2640, platform: 132, actual: 2508 },
            { date: '2024-01-13', orders: 28, total: 3360, platform: 168, actual: 3192 }
        ];
        
        tbody.innerHTML = financeData.map(data => `
            <tr>
                <td>${data.date}</td>
                <td>${data.orders}</td>
                <td>¥${data.total}</td>
                <td>¥${data.platform}</td>
                <td>¥${data.actual}</td>
            </tr>
        `).join('');
    }
}

// 设置功能增强
function saveMerchantSettings() {
    const forms = document.querySelectorAll('#settings-section form');
    const settings = {};
    
    forms.forEach(form => {
        const formData = new FormData(form);
        Object.assign(settings, Object.fromEntries(formData));
    });
    
    Storage.set('merchantSettings', settings);
    showSuccess('设置保存成功');
}

function loadMerchantSettings() {
    const settings = Storage.get('merchantSettings');
    if (settings) {
        const forms = document.querySelectorAll('#settings-section form');
        forms.forEach(form => {
            Object.keys(settings).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) {
                    input.value = settings[key];
                }
            });
        });
    }
}

// 初始化商家数据
function initializeMerchantData() {
    refreshCourtTable();
    refreshBookingTable();
    refreshOrderTable();
    refreshReviewTable();
    refreshFinanceTable();
    loadMerchantSettings();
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

// 场地排布编辑器功能
let currentViewMode = 'list';
let draggedCourt = null;
let selectedCourt = null;

// 切换视图模式
function toggleViewMode(mode) {
    currentViewMode = mode;
    
    const listView = document.getElementById('courts-list-view');
    const layoutView = document.getElementById('courts-layout-view');
    const listBtn = document.getElementById('listViewBtn');
    const layoutBtn = document.getElementById('layoutViewBtn');
    
    if (mode === 'list') {
        listView.style.display = 'block';
        layoutView.style.display = 'none';
        listBtn.classList.add('btn-primary');
        listBtn.classList.remove('btn-outline-primary');
        layoutBtn.classList.add('btn-outline-primary');
        layoutBtn.classList.remove('btn-primary');
        refreshCourtTable();
    } else {
        listView.style.display = 'none';
        layoutView.style.display = 'block';
        layoutBtn.classList.add('btn-primary');
        layoutBtn.classList.remove('btn-outline-primary');
        listBtn.classList.add('btn-outline-primary');
        listBtn.classList.remove('btn-primary');
        initializeLayoutEditor();
    }
}

// 初始化排布编辑器
function initializeLayoutEditor() {
    const canvas = document.getElementById('layout-canvas');
    if (!canvas) return;
    
    // 清空画布
    canvas.innerHTML = '';
    
    // 渲染现有场地
    merchantMockData.courts.forEach(court => {
        createCourtElement(court);
    });
    
    // 设置拖拽事件
    setupDragAndDrop();
}

// 创建场地元素
function createCourtElement(court) {
    const canvas = document.getElementById('layout-canvas');
    const courtElement = document.createElement('div');
    
    courtElement.className = `court-item ${court.type} ${court.status}`;
    courtElement.id = `court-${court.id}`;
    courtElement.style.left = `${court.position.x}px`;
    courtElement.style.top = `${court.position.y}px`;
    
    const statusText = {
        'available': '可用',
        'occupied': '使用中',
        'maintenance': '维护中'
    };
    
    courtElement.innerHTML = `
        <div class="court-info">
            <div class="court-name">${court.name}</div>
            <div class="court-status ${court.status}">${statusText[court.status] || court.status}</div>
        </div>
    `;
    
    // 添加事件监听器
    courtElement.addEventListener('dblclick', () => editCourtName(court.id));
    courtElement.addEventListener('click', () => selectCourt(court.id));
    courtElement.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        showCourtContextMenu(e, court.id);
    });
    
    canvas.appendChild(courtElement);
}

// 设置拖拽功能
function setupDragAndDrop() {
    const canvas = document.getElementById('layout-canvas');
    const toolboxItems = document.querySelectorAll('.toolbox-item');
    
    // 工具箱拖拽
    toolboxItems.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            draggedCourt = {
                type: item.dataset.courtType,
                name: `新场地${merchantMockData.courts.length + 1}`,
                price: 60
            };
            e.dataTransfer.effectAllowed = 'copy';
        });
    });
    
    // 画布拖拽
    canvas.addEventListener('dragover', (e) => {
        e.preventDefault();
        canvas.classList.add('drag-over');
    });
    
    canvas.addEventListener('dragleave', () => {
        canvas.classList.remove('drag-over');
    });
    
    canvas.addEventListener('drop', (e) => {
        e.preventDefault();
        canvas.classList.remove('drag-over');
        
        if (draggedCourt) {
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // 对齐到网格
            const gridSize = merchantMockData.layout.gridSize;
            const alignedX = Math.round(x / gridSize) * gridSize;
            const alignedY = Math.round(y / gridSize) * gridSize;
            
            const newCourt = {
                id: `A${String(merchantMockData.courts.length + 1).padStart(2, '0')}`,
                name: draggedCourt.name,
                type: draggedCourt.type,
                price: draggedCourt.price,
                status: 'available',
                position: { x: alignedX, y: alignedY }
            };
            
            merchantMockData.courts.push(newCourt);
            createCourtElement(newCourt);
            showSuccess('场地添加成功');
            draggedCourt = null;
        }
    });
    
    // 现有场地拖拽
    canvas.addEventListener('mousedown', (e) => {
        const courtElement = e.target.closest('.court-item');
        if (!courtElement) return;
        
        const courtId = courtElement.id.replace('court-', '');
        const court = merchantMockData.courts.find(c => c.id === courtId);
        if (!court) return;
        
        let isDragging = false;
        let startX = e.clientX;
        let startY = e.clientY;
        let startLeft = court.position.x;
        let startTop = court.position.y;
        
        const handleMouseMove = (e) => {
            if (!isDragging) {
                isDragging = true;
                courtElement.classList.add('dragging');
            }
            
            const deltaX = e.clientX - startX;
            const deltaY = e.clientY - startY;
            const newX = startLeft + deltaX;
            const newY = startTop + deltaY;
            
            // 对齐到网格
            const gridSize = merchantMockData.layout.gridSize;
            const alignedX = Math.round(newX / gridSize) * gridSize;
            const alignedY = Math.round(newY / gridSize) * gridSize;
            
            courtElement.style.left = `${alignedX}px`;
            courtElement.style.top = `${alignedY}px`;
        };
        
        const handleMouseUp = () => {
            if (isDragging) {
                const rect = courtElement.getBoundingClientRect();
                const canvasRect = canvas.getBoundingClientRect();
                const x = rect.left - canvasRect.left;
                const y = rect.top - canvasRect.top;
                
                // 对齐到网格
                const gridSize = merchantMockData.layout.gridSize;
                const alignedX = Math.round(x / gridSize) * gridSize;
                const alignedY = Math.round(y / gridSize) * gridSize;
                
                court.position.x = alignedX;
                court.position.y = alignedY;
                
                courtElement.classList.remove('dragging');
                showInfo('场地位置已更新');
            }
            
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
        
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    });
}

// 编辑场地名称
function editCourtName(courtId) {
    const court = merchantMockData.courts.find(c => c.id === courtId);
    if (!court) return;
    
    const courtElement = document.getElementById(`court-${courtId}`);
    const nameElement = courtElement.querySelector('.court-name');
    
    const input = document.createElement('input');
    input.type = 'text';
    input.value = court.name;
    input.className = 'court-name-input';
    
    const originalText = nameElement.textContent;
    nameElement.innerHTML = '';
    nameElement.appendChild(input);
    input.focus();
    input.select();
    
    const finishEdit = () => {
        const newName = input.value.trim();
        if (newName && newName !== court.name) {
            court.name = newName;
            nameElement.textContent = newName;
            showSuccess('场地名称已更新');
        } else {
            nameElement.textContent = originalText;
        }
    };
    
    input.addEventListener('blur', finishEdit);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            finishEdit();
        }
    });
}

// 选择场地
function selectCourt(courtId) {
    // 移除之前的选择
    document.querySelectorAll('.court-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 选择当前场地
    const courtElement = document.getElementById(`court-${courtId}`);
    courtElement.classList.add('selected');
    selectedCourt = courtId;
}

// 显示场地右键菜单
function showCourtContextMenu(e, courtId) {
    e.preventDefault();
    
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        background: white;
        border: 1px solid #ddd;
        border-radius: 4px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        z-index: 1000;
        min-width: 120px;
    `;
    
    menu.innerHTML = `
        <div class="context-menu-item" onclick="editCourtName('${courtId}')">重命名</div>
        <div class="context-menu-item" onclick="toggleCourtStatus('${courtId}')">切换状态</div>
        <div class="context-menu-item" onclick="deleteCourtFromLayout('${courtId}')" style="color: #dc3545;">删除</div>
    `;
    
    document.body.appendChild(menu);
    
    // 点击其他地方关闭菜单
    const closeMenu = () => {
        document.body.removeChild(menu);
        document.removeEventListener('click', closeMenu);
    };
    
    setTimeout(() => {
        document.addEventListener('click', closeMenu);
    }, 100);
}

// 从排布中删除场地
function deleteCourtFromLayout(courtId) {
    confirmAction('确定要删除这个场地吗？', () => {
        const index = merchantMockData.courts.findIndex(c => c.id === courtId);
        if (index > -1) {
            merchantMockData.courts.splice(index, 1);
            const courtElement = document.getElementById(`court-${courtId}`);
            if (courtElement) {
                courtElement.remove();
            }
            showSuccess('场地已删除');
        }
    });
}

// 重置排布
function resetLayout() {
    confirmAction('确定要重置场地排布吗？这将清除所有自定义位置。', () => {
        merchantMockData.courts.forEach((court, index) => {
            court.position.x = 50 + (index % 3) * 150;
            court.position.y = 50 + Math.floor(index / 3) * 100;
        });
        initializeLayoutEditor();
        showSuccess('排布已重置');
    });
}

// 保存排布
function saveLayout() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        Storage.set('venueLayout', merchantMockData.courts);
        showSuccess('场地排布已保存');
    }, 1000);
}

// 预览排布
function previewLayout() {
    showInfo('预览模式：场地排布将显示给用户');
    // 这里可以打开预览窗口或切换到预览模式
}

// 刷新场地表格
function refreshCourtTable() {
    const tbody = document.getElementById('courts-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = merchantMockData.courts.map(court => `
        <tr>
            <td>${court.id}</td>
            <td>${court.name}</td>
            <td>${getCourtTypeName(court.type)}</td>
            <td>¥${court.price}</td>
            <td><span class="badge ${getStatusClass(court.status)}">${getStatusText(court.status)}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1" onclick="editCourt('${court.id}')">编辑</button>
                <button class="btn btn-sm btn-outline-warning me-1" onclick="toggleCourtStatus('${court.id}')">状态</button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteCourt('${court.id}')">删除</button>
            </td>
        </tr>
    `).join('');
}

// 获取场地类型名称
function getCourtTypeName(type) {
    const typeNames = {
        'standard': '标准场地',
        'vip': 'VIP场地',
        'training': '训练场地',
        'competition': '比赛场地'
    };
    return typeNames[type] || type;
}

// 获取状态样式类
function getStatusClass(status) {
    const statusClasses = {
        'available': 'bg-success',
        'occupied': 'bg-warning',
        'maintenance': 'bg-secondary'
    };
    return statusClasses[status] || 'bg-secondary';
}

// 获取状态文本
function getStatusText(status) {
    const statusTexts = {
        'available': '可用',
        'occupied': '使用中',
        'maintenance': '维护中'
    };
    return statusTexts[status] || status;
}

// 实时数据更新
function updateMerchantRealTimeData() {
    // 更新实时状态指示器
    const currentUsage = document.getElementById('current-usage');
    const todayBookingsMerchant = document.getElementById('today-bookings-merchant');
    const pendingBookings = document.getElementById('pending-bookings');
    
    if (currentUsage) {
        const usage = Math.floor(Math.random() * 20) + 70; // 70-90%
        currentUsage.textContent = usage + '%';
    }
    
    if (todayBookingsMerchant) {
        const bookings = parseInt(todayBookingsMerchant.textContent);
        const change = Math.floor(Math.random() * 3);
        todayBookingsMerchant.textContent = bookings + change;
    }
    
    if (pendingBookings) {
        const pending = Math.floor(Math.random() * 5);
        pendingBookings.textContent = pending;
    }
    
    // 更新统计卡片
    updateMerchantStats();
}

// 更新商家统计
function updateMerchantStats() {
    const stats = [
        { id: 'today-bookings-count', change: 1, max: 5 },
        { id: 'today-revenue-merchant', change: 50, max: 200, prefix: '¥' },
        { id: 'active-users-merchant', change: 1, max: 3 },
        { id: 'avg-rating-merchant', change: 0.1, max: 0.3, decimal: true }
    ];
    
    stats.forEach(stat => {
        const element = document.getElementById(stat.id);
        if (element) {
            const currentValue = parseFloat(element.textContent.replace(/[^\d.]/g, ''));
            const change = Math.random() * stat.change;
            const newValue = stat.decimal ? 
                (currentValue + change).toFixed(1) : 
                Math.floor(currentValue + change);
            
            if (stat.prefix) {
                element.textContent = stat.prefix + newValue.toLocaleString();
            } else {
                element.textContent = newValue;
            }
        }
    });
}

// 刷新商家数据
function refreshMerchantData() {
    showLoading();
    setTimeout(() => {
        updateMerchantRealTimeData();
        hideLoading();
        showSuccess('数据已刷新');
    }, 1000);
}

// 生成智能推荐
function generateRecommendations() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        
        // 模拟AI推荐结果
        const recommendations = [
            {
                type: 'pricing',
                title: '价格优化',
                description: '建议在18:00-20:00时段提高价格15%',
                impact: '+¥1,200/月',
                color: 'success'
            },
            {
                type: 'hours',
                title: '时段调整',
                description: '建议延长营业时间至23:00',
                impact: '+¥800/月',
                color: 'info'
            },
            {
                type: 'marketing',
                title: '营销活动',
                description: '建议推出会员充值优惠活动',
                impact: '+¥2,000/月',
                color: 'warning'
            }
        ];
        
        updateRecommendations(recommendations);
        showSuccess('智能推荐已生成');
    }, 2000);
}

// 更新推荐显示
function updateRecommendations(recommendations) {
    const cards = document.querySelectorAll('.recommendation-card');
    cards.forEach((card, index) => {
        if (recommendations[index]) {
            const rec = recommendations[index];
            const title = card.querySelector('h6');
            const description = card.querySelector('p');
            const impact = card.querySelector('.text-success, .text-info, .text-warning');
            
            if (title) title.textContent = rec.title;
            if (description) description.textContent = rec.description;
            if (impact) {
                impact.textContent = `预计增收: ${rec.impact}`;
                impact.className = `text-${rec.color}`;
            }
        }
    });
}

// 应用推荐
function applyRecommendation(type) {
    const recommendations = {
        'pricing': '价格优化建议已应用，系统将在下个计费周期生效',
        'hours': '营业时间调整已应用，新的营业时间已更新',
        'marketing': '营销活动已创建，请前往营销管理页面配置详情'
    };
    
    confirmAction(`确定要应用${type === 'pricing' ? '价格优化' : type === 'hours' ? '时段调整' : '营销活动'}建议吗？`, () => {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess(recommendations[type] || '建议已应用');
        }, 1500);
    });
}

// 查看全部推荐
function viewAllRecommendations() {
    showInfo('跳转到推荐管理页面');
    // 这里可以跳转到专门的推荐管理页面
}

// 改变图表周期
function changeChartPeriod(period) {
    const buttons = document.querySelectorAll('.chart-header .btn-group-sm .btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    showInfo(`已切换到${period === 'week' ? '周' : period === 'month' ? '月' : '年'}视图`);
    
    // 这里可以重新加载图表数据
    console.log(`图表周期切换到: ${period}`);
}

// 启动实时更新
setInterval(updateMerchantRealTimeData, 30000); // 每30秒更新一次

// 导出全局函数
window.addCourt = addCourt;
window.editVenue = editVenue;
window.processBooking = processBooking;
window.replyReview = replyReview;
window.uploadImage = uploadImage;
window.saveSettings = saveSettings;
window.exportFinanceReport = exportFinanceReport;
window.viewBookingDetails = viewBookingDetails;
window.toggleCourtStatus = toggleCourtStatus;
window.editCourt = editCourt;
window.deleteCourt = deleteCourt;
window.saveMerchantSettings = saveMerchantSettings;
window.initializeMerchantData = initializeMerchantData;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.showSuccess = showSuccess;
window.showError = showError;
window.showWarning = showWarning;
window.showInfo = showInfo;
window.confirmAction = confirmAction;
window.Storage = Storage;
window.toggleViewMode = toggleViewMode;
window.resetLayout = resetLayout;
window.saveLayout = saveLayout;
window.previewLayout = previewLayout;
window.editCourtName = editCourtName;
window.selectCourt = selectCourt;
window.deleteCourtFromLayout = deleteCourtFromLayout;
window.updateMerchantRealTimeData = updateMerchantRealTimeData;
window.refreshMerchantData = refreshMerchantData;
window.generateRecommendations = generateRecommendations;
window.applyRecommendation = applyRecommendation;
window.viewAllRecommendations = viewAllRecommendations;
window.changeChartPeriod = changeChartPeriod;
