// 签到积分系统JavaScript文件

// 签到状态
let currentDate = new Date();
let checkedInDates = [];
let userPoints = 0;
let consecutiveDays = 0;
// File System Access 写入功能已去除

// 初始化签到系统
function initCheckin() {
    // 确保当前日期为今天
    currentDate = new Date();

    // 从本地存储加载数据
    loadUserData();
    
    // 生成日历
    generateCalendar();
    
    // 更新用户信息显示
    updateUserInfo();
    
    // 检查今日是否已签到
    checkTodayStatus();

    // 绑定按钮，避免某些环境下内联 onclick 不生效
    const btn = document.getElementById('checkin-btn');
    if (btn) {
        btn.addEventListener('click', () => checkIn());
    }
}

// 加载用户数据
function loadUserData() {
    checkedInDates = utils.storage.get('checkedInDates') || [];
    userPoints = utils.storage.get('userPoints') || 0;
    consecutiveDays = utils.storage.get('consecutiveDays') || 0;
}

// 保存用户数据
function saveUserData() {
    utils.storage.set('checkedInDates', checkedInDates);
    utils.storage.set('userPoints', userPoints);
    utils.storage.set('consecutiveDays', consecutiveDays);
}

// 生成日历
function generateCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    if (!calendarGrid) return;
    
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // 更新月份显示
    const monthElement = document.getElementById('current-month');
    if (monthElement) {
        monthElement.textContent = `${year}年${month + 1}月`;
    }
    
    // 清空日历
    calendarGrid.innerHTML = '';
    
    // 获取当月第一天和最后一天
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // 获取第一天是星期几（0=星期日）
    const firstDayOfWeek = firstDay.getDay();
    
    // 添加上个月的日期（空白）
    for (let i = 0; i < firstDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }
    
    // 添加当月的日期
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        const dateString = formatDateString(year, month, day);
        const today = new Date();
        const isToday = year === today.getFullYear() && 
                       month === today.getMonth() && 
                       day === today.getDate();
        
        // 检查是否已签到
        if (checkedInDates.includes(dateString)) {
            dayElement.classList.add('checked');
        }
        
        // 标记今天
        if (isToday) {
            dayElement.classList.add('today');
            dayElement.style.background = '#dc143c';
            dayElement.style.color = 'white';
            dayElement.style.fontWeight = '700';
        }
        
        // 添加点击事件
        dayElement.addEventListener('click', () => {
            if (isToday && !checkedInDates.includes(dateString)) {
                checkIn();
            }
        });
        
        calendarGrid.appendChild(dayElement);
    }
}

// 切换月份
function changeMonth(direction) {
    currentDate.setMonth(currentDate.getMonth() + direction);
    generateCalendar();
}

// 格式化日期字符串
function formatDateString(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

// 签到
function checkIn() {
    const today = new Date();
    const todayString = formatDateString(today.getFullYear(), today.getMonth(), today.getDate());
    
    // 已签过也允许点击，但不重复加分
    const already = checkedInDates.includes(todayString);
    
    // 仅首次点击记录日期与加分
    if (!already) {
        checkedInDates.push(todayString);
    }
    
    // 计算连续签到天数（首次才更新）
    if (!already) {
        calculateConsecutiveDays();
    }
    
    // 本次签到固定加 1 分（仅首次）
    let pointsEarned = 0;
    if (!already) {
        pointsEarned = 1;
        const currentStored = utils.storage.get('userPoints') || 0;
        userPoints = currentStored + pointsEarned;
        utils.storage.set('userPoints', userPoints);
    }
    
    // 保存数据
    saveUserData();
    
    // 不写入db.txt
    // 更新UI
    generateCalendar();
    // 连续签到数字在首次签到时 +1 的结果已体现在 calculateConsecutiveDays 中
    updateUserInfo();
    
    // 显示签到成功消息
    if (!already) {
        showCheckinSuccess(pointsEarned);
    } else {
        showMessage('今天已经签过到了哦，积分不重复增加', 'info');
    }
    
    // 添加签到动画
    addCheckinAnimation();
}

// 已移除txt写入相关函数

// 计算连续签到天数
function calculateConsecutiveDays() {
    const today = new Date();
    let consecutive = 0;
    
    // 按日期排序签到记录
    const sortedDates = checkedInDates.sort().reverse();
    
    for (let i = 0; i < sortedDates.length; i++) {
        const checkDate = new Date(sortedDates[i]);
        const expectedDate = new Date(today);
        expectedDate.setDate(today.getDate() - i);
        
        const checkDateString = formatDateString(checkDate.getFullYear(), checkDate.getMonth(), checkDate.getDate());
        const expectedDateString = formatDateString(expectedDate.getFullYear(), expectedDate.getMonth(), expectedDate.getDate());
        
        if (checkDateString === expectedDateString) {
            consecutive++;
        } else {
            break;
        }
    }
    
    consecutiveDays = consecutive;
}

// 计算积分奖励
function calculatePoints() {
    let basePoints = 10; // 基础积分
    
    // 连续签到奖励
    if (consecutiveDays >= 30) {
        basePoints += 50; // 连续30天额外奖励
    } else if (consecutiveDays >= 14) {
        basePoints += 30; // 连续14天额外奖励
    } else if (consecutiveDays >= 7) {
        basePoints += 20; // 连续7天额外奖励
    } else if (consecutiveDays >= 3) {
        basePoints += 10; // 连续3天额外奖励
    }
    
    // 特殊日期奖励
    const today = new Date();
    const dayOfWeek = today.getDay();
    
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        basePoints += 5; // 周末额外奖励
    }
    
    // 月初奖励
    if (today.getDate() === 1) {
        basePoints += 20; // 月初额外奖励
    }
    
    return basePoints;
}

// 更新用户信息显示
function updateUserInfo() {
    // 更新积分显示
    const totalPointsElement = document.getElementById('total-points');
    if (totalPointsElement) {
        animateNumber(totalPointsElement, userPoints);
    }
    
    // 更新连续签到天数
    const totalDaysElement = document.getElementById('total-days');
    if (totalDaysElement) {
        animateNumber(totalDaysElement, consecutiveDays);
    }
    
    // 更新用户等级
    updateUserLevel();
}

// 更新用户等级
function updateUserLevel() {
    const userLevelElement = document.querySelector('.user-level');
    if (!userLevelElement) return;
    
    let level = 1;
    let levelName = '初学者';
    
    if (userPoints >= 5000) {
        level = 6;
        levelName = '文化大师';
    } else if (userPoints >= 2000) {
        level = 5;
        levelName = '文化专家';
    } else if (userPoints >= 1000) {
        level = 4;
        levelName = '文化达人';
    } else if (userPoints >= 500) {
        level = 3;
        levelName = '文化爱好者';
    } else if (userPoints >= 100) {
        level = 2;
        levelName = '文化新手';
    }
    
    userLevelElement.textContent = `${levelName} (等级 ${level})`;
    
    // 根据等级改变颜色
    const colors = ['#95a5a6', '#e74c3c', '#f39c12', '#27ae60', '#8e44ad', '#d4af37'];
    userLevelElement.style.color = colors[level - 1] || colors[0];
    userLevelElement.style.fontWeight = '600';
}

// 检查今日签到状态
function checkTodayStatus() {
    const today = new Date();
    const todayString = formatDateString(today.getFullYear(), today.getMonth(), today.getDate());
    const checkinBtn = document.getElementById('checkin-btn');
    
    if (checkinBtn) {
        // 始终保持可点击与红色样式；是否已签由点击时提示
        checkinBtn.textContent = '今日签到';
        checkinBtn.disabled = false;
        checkinBtn.style.background = '#dc143c';
        checkinBtn.style.color = '#fff';
    }
}

// 显示签到成功消息
function showCheckinSuccess(pointsEarned) {
    const message = document.createElement('div');
    message.className = 'checkin-success-message';
    message.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h3>签到成功！</h3>
            <p>获得积分：<span class="points">+${pointsEarned}</span></p>
            <p>连续签到：${consecutiveDays}天</p>
        </div>
    `;
    
    // 添加样式
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        border-radius: 20px;
        padding: 30px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: bounceIn 0.6s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        .checkin-success-message .success-content i {
            font-size: 3rem;
            color: #27ae60;
            margin-bottom: 15px;
        }
        
        .checkin-success-message .success-content h3 {
            color: #2c3e50;
            margin-bottom: 10px;
        }
        
        .checkin-success-message .success-content p {
            color: #7f8c8d;
            margin: 5px 0;
        }
        
        .checkin-success-message .points {
            color: #d4af37;
            font-weight: 700;
            font-size: 1.2rem;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(message);
    
    // 3秒后自动关闭
    setTimeout(() => {
        message.remove();
        style.remove();
    }, 3000);
}

// 添加签到动画
function addCheckinAnimation() {
    const checkinBtn = document.getElementById('checkin-btn');
    if (checkinBtn) {
        checkinBtn.classList.add('animate-bounceIn');
        setTimeout(() => {
            checkinBtn.classList.remove('animate-bounceIn');
        }, 600);
    }
    
    // 为日历添加动画
    const calendarDays = document.querySelectorAll('.calendar-day.today');
    calendarDays.forEach(day => {
        day.classList.add('animate-pulse');
        setTimeout(() => {
            day.classList.remove('animate-pulse');
        }, 2000);
    });
}

// 数字动画
function animateNumber(element, target) {
    const start = parseInt(element.textContent) || 0;
    const increment = (target - start) / 30;
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 50);
}

// 显示消息
function showMessage(text, type = 'info') {
    const message = document.createElement('div');
    message.className = `message message-${type}`;
    message.textContent = text;
    
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    const colors = {
        info: '#3498db',
        success: '#27ae60',
        warning: '#f39c12',
        error: '#e74c3c'
    };
    
    message.style.background = colors[type] || colors.info;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            message.remove();
        }, 300);
    }, 3000);
}

// 兑换奖励
function exchangeReward(points, rewardName) {
    if (userPoints >= points) {
        userPoints -= points;
        saveUserData();
        updateUserInfo();
        showMessage(`成功兑换${rewardName}！`, 'success');
    } else {
        showMessage('积分不足！', 'warning');
    }
}

// 获取签到统计
function getCheckinStats() {
    const totalDays = checkedInDates.length;
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();
    
    const thisMonthDays = checkedInDates.filter(date => {
        const d = new Date(date);
        return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    }).length;
    
    return {
        totalDays,
        thisMonthDays,
        consecutiveDays,
        userPoints
    };
}

// 页面加载完成后初始化签到系统
document.addEventListener('DOMContentLoaded', function() {
    // 如果页面包含签到区域，则初始化签到系统
    if (document.getElementById('checkin')) {
        initCheckin();
        // 监听本地存储变化（来自答题页等处的积分更新）
        window.addEventListener('storage', (e) => {
            if (e.key === 'userPoints') {
                const latest = utils.storage.get('userPoints') || 0;
                userPoints = latest;
                updateUserInfo();
            }
        });
        // 已移除本地txt连接逻辑
    }
});

// 导出函数供HTML调用
window.checkIn = checkIn;
window.changeMonth = changeMonth;
window.exchangeReward = exchangeReward;
