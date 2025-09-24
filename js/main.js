// 主要JavaScript功能文件

// 全局变量
let currentSlideIndex = 0;
let slideInterval;
let isMenuOpen = false;

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    // 初始化各个模块
    initNavigation();
    initSlider();
    initScrollEffects();
    initBackToTop();
    initAnimations();
}


// 初始化导航功能
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    
    // 移动端菜单切换
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            isMenuOpen = !isMenuOpen;
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            
            // 添加动画效果
            if (isMenuOpen) {
                hamburger.style.transform = 'rotate(90deg)';
            } else {
                hamburger.style.transform = 'rotate(0deg)';
            }
        });
    }
    
    // 导航链接点击事件
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href') || '';
            // 仅对站内锚点滚动进行拦截，.html链接让浏览器正常跳转
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                scrollToSection(targetId);
            }
            
            // 关闭移动端菜单
            if (isMenuOpen) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                isMenuOpen = false;
                hamburger.style.transform = 'rotate(0deg)';
            }
        });
    });
    
    // 滚动时导航栏样式变化
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// 初始化轮播图
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    // 清除之前的定时器
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
    
    // 默认展示第二张
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === 1) {
            slide.classList.add('active');
        }
    });
    
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === 1) {
            dot.classList.add('active');
        }
    });
    
    // 重置当前幻灯片索引为第二张
    currentSlideIndex = 1;
    
    // 延迟启动自动轮播，避免立即刷新
    setTimeout(() => {
        slideInterval = setInterval(() => {
            changeSlide(1);
        }, 5000);
    }, 1000);
    
    // 鼠标悬停时暂停轮播
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mouseenter', () => {
            if (slideInterval) {
                clearInterval(slideInterval);
                slideInterval = null;
            }
        });
        
        hero.addEventListener('mouseleave', () => {
            if (!slideInterval) {
                slideInterval = setInterval(() => {
                    changeSlide(1);
                }, 5000);
            }
        });

        // 触摸滑动（移动端）
        let touchStartX = 0;
        let touchEndX = 0;
        const minSwipeDistance = 40;

        hero.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        hero.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const distance = touchEndX - touchStartX;
            if (Math.abs(distance) > minSwipeDistance) {
                if (distance < 0) {
                    changeSlide(1); // 向左划下一张
                } else {
                    changeSlide(-1); // 向右划上一张
                }
            }
        }, { passive: true });
    }
}

// 切换轮播图
function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    // 移除当前活动状态
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // 计算下一张幻灯片索引
    currentSlideIndex += direction;
    
    // 循环处理
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // 添加新的活动状态
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
    
    // 添加动画效果
    const slideContent = slides[currentSlideIndex].querySelector('.slide-content');
    if (slideContent) {
        // 仅在切换瞬间触发一次动画
        slideContent.classList.remove('animate-slideInUp');
        void slideContent.offsetWidth; // 强制reflow
        slideContent.classList.add('animate-slideInUp');
        slideContent.addEventListener('animationend', () => {
            slideContent.classList.remove('animate-slideInUp');
        }, { once: true });
    }
}

// 跳转到指定幻灯片
function gotoSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0) return;
    
    // 移除当前活动状态
    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');
    
    // 设置新的当前幻灯片
    currentSlideIndex = n - 1;
    
    // 添加新的活动状态
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
    
    // 重置自动轮播
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

// 滚动到指定区域
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 70; // 考虑导航栏高度
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// 滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 初始化滚动效果
function initScrollEffects() {
    // 创建Intersection Observer用于滚动动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeIn');
                
                // 为子元素添加延迟动画
                const children = entry.target.querySelectorAll('.feature-card, .knowledge-card, .about-feature');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate-slideInUp');
                    }, index * 100);
                });
                
                // 初始化特定区域的功能
                if (entry.target.id === 'quiz') {
                    // 初始化答题系统
                    if (typeof initQuiz === 'function') {
                        initQuiz();
                    }
                } else if (entry.target.id === 'checkin') {
                    // 初始化签到系统
                    if (typeof initCheckin === 'function') {
                        initCheckin();
                    }
                }
            }
        });
    }, observerOptions);
    
    // 观察需要动画的元素
    const animatedElements = document.querySelectorAll('.features, .knowledge-section, .quiz-section, .checkin-section, .about-section');
    animatedElements.forEach(el => observer.observe(el));
}

// 初始化返回顶部按钮
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
    }
}

// 初始化动画效果
function initAnimations() {
    // 为按钮添加悬停效果
    const buttons = document.querySelectorAll('button, .cta-button, .feature-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('hover-lift');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('hover-lift');
        });
    });
    
    // 为卡片添加悬停效果
    const cards = document.querySelectorAll('.feature-card, .knowledge-card, .reward-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hover-scale');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-scale');
        });
    });
}

// 知识普及标签切换
function showTab(tabName) {
    // 隐藏所有标签面板
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabPanels.forEach(panel => {
        panel.classList.remove('active');
    });
    
    // 移除所有标签按钮的活动状态
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // 显示选中的标签面板
    const activePanel = document.getElementById(tabName);
    if (activePanel) {
        activePanel.classList.add('active');
        activePanel.classList.add('animate-fadeIn');
    }
    
    // 激活对应的标签按钮
    const activeBtn = document.querySelector(`[onclick="showTab('${tabName}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// 粒子效果
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(212, 175, 55, 0.6);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${3 + Math.random() * 4}s linear infinite;
        `;
        hero.appendChild(particle);
    }
}

// 打字机效果
function typewriterEffect(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 数字计数动画
function animateNumber(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateNumber() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateNumber);
        } else {
            element.textContent = target;
        }
    }
    
    updateNumber();
}

// 水波纹效果
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// 为所有按钮添加水波纹效果
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button, .cta-button, .feature-btn, .quiz-btn, .checkin-btn, .reward-btn');
    buttons.forEach(button => {
        button.addEventListener('click', createRipple);
    });
});

// 滚动视差效果
function initParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.slide-bg');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// 初始化视差效果
initParallax();

// 创建粒子效果
setTimeout(createParticles, 2000);

// 工具函数
const utils = {
    // 防抖函数
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // 节流函数
    throttle: function(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // 获取随机数
    random: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    // 格式化日期
    formatDate: function(date) {
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return date.toLocaleDateString('zh-CN', options);
    },
    
    // 本地存储
    storage: {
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
        }
    }
};

// 导出函数供其他文件使用
window.scrollToSection = scrollToSection;
window.scrollToTop = scrollToTop;
window.changeSlide = changeSlide;
window.gotoSlide = gotoSlide;
window.showTab = showTab;
window.utils = utils;
