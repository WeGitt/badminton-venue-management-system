// 管理后台JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    initializeAdmin();
    initializeCharts();
    initializeNavigation();
    initializeModals();
});

function initializeAdmin() {
    // 初始化管理后台
    console.log('管理后台初始化完成');
    
    // 添加页面加载动画
    document.body.classList.add('fade-in-up');
    
    // 初始化数据表格
    setTimeout(() => {
        initializeTables();
    }, 500);
}

function initializeCharts() {
    // 检查Chart.js是否加载
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js未加载，跳过图表初始化');
        return;
    }
    
    // 订单趋势图表
    const orderTrendCtx = document.getElementById('orderTrendChart');
    if (orderTrendCtx) {
        new Chart(orderTrendCtx, {
            type: 'line',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '订单数量',
                    data: [120, 150, 180, 200, 220, 250],
                    borderColor: '#007bff',
                    backgroundColor: 'rgba(0, 123, 255, 0.1)',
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

    // 场馆分布图表
    const venueDistributionCtx = document.getElementById('venueDistributionChart');
    if (venueDistributionCtx) {
        new Chart(venueDistributionCtx, {
            type: 'doughnut',
            data: {
                labels: ['北京', '上海', '广州', '深圳', '其他'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        '#007bff',
                        '#28a745',
                        '#ffc107',
                        '#dc3545',
                        '#6c757d'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1,
                plugins: {
                    legend: {
                        position: 'bottom'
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

    // 用户增长图表
    const userGrowthCtx = document.getElementById('userGrowthChart');
    if (userGrowthCtx) {
        new Chart(userGrowthCtx, {
            type: 'bar',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '新增用户',
                    data: [200, 300, 400, 350, 500, 600],
                    backgroundColor: '#28a745'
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

    // 收入统计图表
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
                datasets: [{
                    label: '收入',
                    data: [50000, 60000, 70000, 65000, 80000, 90000],
                    backgroundColor: '#ffc107'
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
                        },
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
}

function initializeNavigation() {
    // 侧边栏导航
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除所有活动状态
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // 添加当前活动状态
            this.classList.add('active');
            
            // 获取目标区域
            const targetSection = this.getAttribute('data-section');
            if (targetSection) {
                showSection(targetSection);
            }
        });
    });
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
        
        // 更新页面标题和面包屑
        const pageTitle = document.getElementById('page-title');
        const pageSubtitle = document.getElementById('page-subtitle');
        const breadcrumbCurrent = document.getElementById('breadcrumb-current');
        
        const sectionInfo = {
            'dashboard': { 
                title: '仪表盘', 
                subtitle: '系统概览和关键指标监控',
                breadcrumb: '仪表盘'
            },
            'users': { 
                title: '用户管理', 
                subtitle: '管理系统中的所有用户账户',
                breadcrumb: '用户管理'
            },
            'venues': { 
                title: '场馆管理', 
                subtitle: '管理所有入驻的羽毛球场馆',
                breadcrumb: '场馆管理'
            },
            'orders': { 
                title: '订单管理', 
                subtitle: '管理所有预订订单和交易记录',
                breadcrumb: '订单管理'
            },
            'statistics': { 
                title: '数据统计', 
                subtitle: '系统运营数据分析和报表',
                breadcrumb: '数据统计'
            },
            'settings': { 
                title: '系统设置', 
                subtitle: '系统参数配置和权限管理',
                breadcrumb: '系统设置'
            }
        };
        
        const info = sectionInfo[sectionId] || { title: '管理后台', subtitle: '', breadcrumb: '首页' };
        
        if (pageTitle) pageTitle.textContent = info.title;
        if (pageSubtitle) pageSubtitle.textContent = info.subtitle;
        if (breadcrumbCurrent) breadcrumbCurrent.textContent = info.breadcrumb;
        
        // 显示/隐藏快捷操作面板
        const quickActions = document.getElementById('quick-actions');
        if (quickActions) {
            quickActions.style.display = sectionId === 'dashboard' ? 'block' : 'none';
        }
        
        // 添加切换动画
        targetSection.classList.add('fade-in-up');
        setTimeout(() => {
            targetSection.classList.remove('fade-in-up');
        }, 600);
        
        // 记录页面访问
        console.log(`切换到页面: ${info.title}`);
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

// 数据模拟
const mockData = {
    users: [
        { id: 1, username: '张三', phone: '138****1234', role: '普通用户', status: '正常', registerTime: '2024-01-01' },
        { id: 2, username: '李四', phone: '139****5678', role: 'VIP用户', status: '正常', registerTime: '2024-01-02' },
        { id: 3, username: '王五', phone: '137****9012', role: '普通用户', status: '禁用', registerTime: '2024-01-03' }
    ],
    venues: [
        { id: 1, name: '阳光羽毛球馆', address: '北京市朝阳区', phone: '010-12345678', courts: 8, status: '营业中' },
        { id: 2, name: '活力羽毛球俱乐部', address: '上海市浦东新区', phone: '021-87654321', courts: 12, status: '待审核' }
    ],
    orders: [
        { id: 'ORD20240115001', user: '张三', venue: '阳光羽毛球馆', time: '2024-01-15 14:00-16:00', amount: 120, status: '已完成' },
        { id: 'ORD20240115002', user: '李四', venue: '活力羽毛球俱乐部', time: '2024-01-15 16:00-18:00', amount: 150, status: '进行中' }
    ]
};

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

// 用户管理功能
function editUser(userId) {
    const user = mockData.users.find(u => u.id === userId);
    if (user) {
        const newUsername = prompt('修改用户名:', user.username);
        if (newUsername && newUsername.trim()) {
            user.username = newUsername.trim();
            showSuccess('用户信息修改成功');
            refreshUserTable();
        }
    }
}

function toggleUserStatus(userId) {
    const user = mockData.users.find(u => u.id === userId);
    if (user) {
        const action = user.status === '正常' ? '禁用' : '启用';
        confirmAction(`确定要${action}用户"${user.username}"吗？`, () => {
            user.status = user.status === '正常' ? '禁用' : '正常';
            showSuccess(`用户已${action}`);
            refreshUserTable();
        });
    }
}

function deleteUser(userId) {
    const user = mockData.users.find(u => u.id === userId);
    if (user) {
        confirmAction(`确定要删除用户"${user.username}"吗？此操作不可恢复。`, () => {
            const index = mockData.users.findIndex(u => u.id === userId);
            if (index > -1) {
                mockData.users.splice(index, 1);
                showSuccess('用户删除成功');
                refreshUserTable();
            }
        });
    }
}

function refreshUserTable() {
    const tbody = document.querySelector('#users-section tbody');
    if (tbody) {
        tbody.innerHTML = mockData.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.phone}</td>
                <td>${user.registerTime}</td>
                <td><span class="badge ${user.status === '正常' ? 'bg-success' : 'bg-danger'}">${user.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="editUser(${user.id})">编辑</button>
                    <button class="btn btn-sm btn-outline-warning me-1" onclick="toggleUserStatus(${user.id})">${user.status === '正常' ? '禁用' : '启用'}</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})">删除</button>
                </td>
            </tr>
        `).join('');
    }
}

// 场馆管理功能
function editVenue(venueId) {
    const venue = mockData.venues.find(v => v.id === venueId);
    if (venue) {
        const newName = prompt('修改场馆名称:', venue.name);
        if (newName && newName.trim()) {
            venue.name = newName.trim();
            showSuccess('场馆信息修改成功');
            refreshVenueTable();
        }
    }
}

function approveVenue(venueId) {
    const venue = mockData.venues.find(v => v.id === venueId);
    if (venue) {
        confirmAction(`确定要审核通过场馆"${venue.name}"吗？`, () => {
            venue.status = '营业中';
            showSuccess('场馆审核通过');
            refreshVenueTable();
        });
    }
}

function toggleVenueStatus(venueId) {
    const venue = mockData.venues.find(v => v.id === venueId);
    if (venue) {
        const action = venue.status === '营业中' ? '禁用' : '启用';
        confirmAction(`确定要${action}场馆"${venue.name}"吗？`, () => {
            venue.status = venue.status === '营业中' ? '禁用' : '营业中';
            showSuccess(`场馆已${action}`);
            refreshVenueTable();
        });
    }
}

function refreshVenueTable() {
    const tbody = document.querySelector('#venues-section tbody');
    if (tbody) {
        tbody.innerHTML = mockData.venues.map(venue => `
            <tr>
                <td>${venue.name}</td>
                <td>${venue.address}</td>
                <td>${venue.phone}</td>
                <td>${venue.courts}</td>
                <td><span class="badge ${venue.status === '营业中' ? 'bg-success' : venue.status === '待审核' ? 'bg-info' : 'bg-danger'}">${venue.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary me-1" onclick="editVenue(${venue.id})">编辑</button>
                    ${venue.status === '待审核' ? `<button class="btn btn-sm btn-outline-warning me-1" onclick="approveVenue(${venue.id})">审核</button>` : ''}
                    <button class="btn btn-sm btn-outline-danger" onclick="toggleVenueStatus(${venue.id})">${venue.status === '营业中' ? '禁用' : '启用'}</button>
                </td>
            </tr>
        `).join('');
    }
}

// 订单管理功能
function viewOrderDetails(orderId) {
    const order = mockData.orders.find(o => o.id === orderId);
    if (order) {
        const details = `
订单详情：
订单号：${order.id}
用户：${order.user}
场馆：${order.venue}
时间：${order.time}
金额：¥${order.amount}
状态：${order.status}
        `;
        alert(details);
    }
}

function refreshOrderTable() {
    const tbody = document.querySelector('#orders-section tbody');
    if (tbody) {
        tbody.innerHTML = mockData.orders.map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${order.user}</td>
                <td>${order.venue}</td>
                <td>${order.time}</td>
                <td>¥${order.amount}</td>
                <td><span class="badge ${order.status === '已完成' ? 'bg-success' : order.status === '进行中' ? 'bg-warning' : 'bg-info'}">${order.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="viewOrderDetails('${order.id}')">查看</button>
                </td>
            </tr>
        `).join('');
    }
}

// 搜索功能增强
function searchUsers() {
    const searchInput = document.querySelector('input[placeholder="搜索用户..."]');
    const statusSelect = document.querySelector('#users-section select');
    const roleSelect = document.querySelectorAll('#users-section select')[1];
    
    if (searchInput) {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const status = statusSelect ? statusSelect.value : '';
        const role = roleSelect ? roleSelect.value : '';
        
        let filteredUsers = mockData.users;
        
        if (searchTerm) {
            filteredUsers = filteredUsers.filter(user => 
                user.username.toLowerCase().includes(searchTerm) || 
                user.phone.includes(searchTerm)
            );
        }
        
        if (status && status !== '全部状态') {
            filteredUsers = filteredUsers.filter(user => user.status === status);
        }
        
        if (role && role !== '全部角色') {
            filteredUsers = filteredUsers.filter(user => user.role === role);
        }
        
        // 更新表格显示
        const tbody = document.querySelector('#users-section tbody');
        if (tbody) {
            tbody.innerHTML = filteredUsers.map(user => `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.username}</td>
                    <td>${user.phone}</td>
                    <td>${user.registerTime}</td>
                    <td><span class="badge ${user.status === '正常' ? 'bg-success' : 'bg-danger'}">${user.status}</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="editUser(${user.id})">编辑</button>
                        <button class="btn btn-sm btn-outline-warning me-1" onclick="toggleUserStatus(${user.id})">${user.status === '正常' ? '禁用' : '启用'}</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})">删除</button>
                    </td>
                </tr>
            `).join('');
        }
        
        showInfo(`找到 ${filteredUsers.length} 个用户`);
    }
}

// 批量操作
function batchDeleteUsers() {
    const checkboxes = document.querySelectorAll('#users-section input[type="checkbox"]:checked');
    if (checkboxes.length === 0) {
        showWarning('请先选择要删除的用户');
        return;
    }
    
    confirmAction(`确定要删除选中的 ${checkboxes.length} 个用户吗？`, () => {
        checkboxes.forEach(checkbox => {
            const userId = parseInt(checkbox.value);
            const index = mockData.users.findIndex(u => u.id === userId);
            if (index > -1) {
                mockData.users.splice(index, 1);
            }
        });
        showSuccess(`已删除 ${checkboxes.length} 个用户`);
        refreshUserTable();
    });
}

// 导出数据功能
function exportUsers() {
    const csvContent = [
        ['ID', '用户名', '手机号', '角色', '状态', '注册时间'],
        ...mockData.users.map(user => [user.id, user.username, user.phone, user.role, user.status, user.registerTime])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'users.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showSuccess('用户数据导出成功');
}

// 系统设置保存
function saveSystemSettings() {
    const form = document.querySelector('#settings-section form');
    if (form) {
        const formData = new FormData(form);
        const settings = Object.fromEntries(formData);
        
        // 保存到本地存储
        Storage.set('systemSettings', settings);
        
        showSuccess('系统设置保存成功');
    }
}

// 加载系统设置
function loadSystemSettings() {
    const settings = Storage.get('systemSettings');
    if (settings) {
        const form = document.querySelector('#settings-section form');
        if (form) {
            Object.keys(settings).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) {
                    input.value = settings[key];
                }
            });
        }
    }
}

// 初始化数据表格
function initializeTables() {
    refreshUserTable();
    refreshVenueTable();
    refreshOrderTable();
    loadSystemSettings();
}

// 用户管理功能
function addUser() {
    const form = document.querySelector('#addUserModal form');
    if (form) {
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData);
        
        // 验证数据
        if (!userData.username || !userData.phone || !userData.password) {
            showError('请填写所有必填字段');
            return;
        }
        
        if (!validatePhone(userData.phone)) {
            showError('请输入正确的手机号');
            return;
        }
        
        // 模拟添加用户
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('用户添加成功');
            bootstrap.Modal.getInstance(document.getElementById('addUserModal')).hide();
            form.reset();
        }, 1000);
    }
}

// 场馆管理功能
function addVenue() {
    const form = document.querySelector('#addVenueModal form');
    if (form) {
        const formData = new FormData(form);
        const venueData = Object.fromEntries(formData);
        
        // 验证数据
        if (!venueData.name || !venueData.address || !venueData.phone) {
            showError('请填写所有必填字段');
            return;
        }
        
        // 模拟添加场馆
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess('场馆添加成功');
            bootstrap.Modal.getInstance(document.getElementById('addVenueModal')).hide();
            form.reset();
        }, 1000);
    }
}

// 导出数据
function exportData() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('数据导出成功');
    }, 1000);
}

// 打印数据
function printData() {
    window.print();
}

// 删除确认
function confirmDelete(itemName, callback) {
    confirmAction(`确定要删除${itemName}吗？此操作不可恢复。`, callback);
}

// 批量操作
function batchOperation(operation) {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    if (checkboxes.length === 0) {
        showWarning('请先选择要操作的项目');
        return;
    }
    
    confirmAction(`确定要对选中的${checkboxes.length}个项目执行${operation}操作吗？`, () => {
        showLoading();
        setTimeout(() => {
            hideLoading();
            showSuccess(`${operation}操作完成`);
        }, 1000);
    });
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

// 新增交互功能
function changeChartPeriod(period) {
    // 更新图表时间周期
    const buttons = document.querySelectorAll('.btn-group-sm .btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    showInfo(`已切换到${period === '6months' ? '6个月' : period === '3months' ? '3个月' : '1个月'}视图`);
    
    // 这里可以重新加载图表数据
    console.log(`图表周期切换到: ${period}`);
}

function filterActivities(type) {
    // 过滤活动流
    const buttons = document.querySelectorAll('.activity-feed + .chart-header .btn-group-sm .btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    showInfo(`已过滤${type === 'all' ? '全部' : type === 'orders' ? '订单' : type === 'users' ? '用户' : '场馆'}活动`);
    
    // 这里可以实现实际的过滤逻辑
    console.log(`活动过滤类型: ${type}`);
}

function loadMoreActivities() {
    showLoading();
    setTimeout(() => {
        hideLoading();
        showSuccess('已加载更多活动记录');
    }, 1000);
}

function viewAllTodos() {
    showInfo('跳转到待办事项管理页面');
    // 这里可以跳转到专门的待办事项页面
}

function toggleTodo(todoId) {
    const checkbox = document.getElementById(todoId);
    const todoItem = checkbox.closest('.todo-item');
    
    if (checkbox.checked) {
        todoItem.classList.add('completed');
        showSuccess('任务已完成');
    } else {
        todoItem.classList.remove('completed');
        showInfo('任务已取消完成');
    }
}

// 实时数据更新
function updateRealTimeData() {
    // 模拟实时数据更新
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        const currentValue = parseInt(stat.textContent.replace(/[^\d]/g, ''));
        const change = Math.floor(Math.random() * 10) - 5; // -5 到 +5 的随机变化
        const newValue = Math.max(0, currentValue + change);
        
        if (stat.textContent.includes('¥')) {
            stat.textContent = `¥${newValue.toLocaleString()}`;
        } else {
            stat.textContent = newValue.toLocaleString();
        }
    });
}

// 启动实时更新
setInterval(updateRealTimeData, 30000); // 每30秒更新一次

// 导出全局函数
window.addUser = addUser;
window.addVenue = addVenue;
window.searchUsers = searchUsers;
window.exportData = exportData;
window.printData = printData;
window.confirmDelete = confirmDelete;
window.batchOperation = batchOperation;
window.editUser = editUser;
window.toggleUserStatus = toggleUserStatus;
window.deleteUser = deleteUser;
window.editVenue = editVenue;
window.approveVenue = approveVenue;
window.toggleVenueStatus = toggleVenueStatus;
window.viewOrderDetails = viewOrderDetails;
window.batchDeleteUsers = batchDeleteUsers;
window.exportUsers = exportUsers;
window.saveSystemSettings = saveSystemSettings;
window.initializeTables = initializeTables;
window.showLoading = showLoading;
window.hideLoading = hideLoading;
window.showSuccess = showSuccess;
window.showError = showError;
window.showWarning = showWarning;
window.showInfo = showInfo;
window.confirmAction = confirmAction;
window.validatePhone = validatePhone;
window.Storage = Storage;
window.changeChartPeriod = changeChartPeriod;
window.filterActivities = filterActivities;
window.loadMoreActivities = loadMoreActivities;
window.viewAllTodos = viewAllTodos;
window.toggleTodo = toggleTodo;