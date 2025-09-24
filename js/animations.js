// 高级动画效果JavaScript文件

// 动画控制器
class AnimationController {
    constructor() {
        this.animations = new Map();
        this.observers = new Map();
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupHoverAnimations();
        this.setupClickAnimations();
        this.setupParticleSystem();
        this.setupTypingEffect();
    }
    
    // 设置交叉观察器
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerAnimation(entry.target);
                }
            });
        }, observerOptions);
        
        // 观察所有需要动画的元素
        const animatedElements = document.querySelectorAll('[data-animation]');
        animatedElements.forEach(el => {
            this.intersectionObserver.observe(el);
        });
    }
    
    // 触发动画
    triggerAnimation(element) {
        const animationType = element.dataset.animation;
        const delay = element.dataset.delay || 0;
        
        setTimeout(() => {
            element.classList.add(`animate-${animationType}`);
            
            // 添加动画完成后的回调
            element.addEventListener('animationend', () => {
                element.classList.add('animation-completed');
            }, { once: true });
        }, delay);
    }
    
    // 设置滚动动画
    setupScrollAnimations() {
        let ticking = false;
        
        const updateScrollAnimations = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            // 视差滚动效果
            const parallaxElements = document.querySelectorAll('.parallax');
            parallaxElements.forEach(element => {
                element.style.transform = `translateY(${rate}px)`;
            });
            
            // 导航栏透明度变化
            const navbar = document.getElementById('navbar');
            if (navbar) {
                const opacity = Math.min(scrolled / 100, 1);
                navbar.style.background = `rgba(255, 255, 255, ${0.95 + opacity * 0.05})`;
            }
            
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollAnimations);
                ticking = true;
            }
        });
    }
    
    // 设置悬停动画
    setupHoverAnimations() {
        // 卡片悬停效果
        const cards = document.querySelectorAll('.feature-card, .knowledge-card, .reward-item');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.addHoverEffect(card, 'hover-lift');
            });
            
            card.addEventListener('mouseleave', () => {
                this.removeHoverEffect(card, 'hover-lift');
            });
        });
        
        // 按钮悬停效果
        const buttons = document.querySelectorAll('button, .cta-button, .feature-btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.addHoverEffect(button, 'hover-scale');
            });
            
            button.addEventListener('mouseleave', () => {
                this.removeHoverEffect(button, 'hover-scale');
            });
        });
        
        // 图标悬停效果
        const icons = document.querySelectorAll('.feature-icon, .reward-icon');
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                this.addHoverEffect(icon, 'hover-rotate');
            });
            
            icon.addEventListener('mouseleave', () => {
                this.removeHoverEffect(icon, 'hover-rotate');
            });
        });
    }
    
    // 设置点击动画
    setupClickAnimations() {
        // 水波纹效果
        const clickableElements = document.querySelectorAll('button, .cta-button, .feature-btn, .quiz-btn, .checkin-btn, .reward-btn');
        clickableElements.forEach(element => {
            element.addEventListener('click', (e) => {
                this.createRippleEffect(e, element);
            });
        });
        
        // 按钮点击反馈
        clickableElements.forEach(element => {
            element.addEventListener('mousedown', () => {
                element.classList.add('clicked');
            });
            
            element.addEventListener('mouseup', () => {
                setTimeout(() => {
                    element.classList.remove('clicked');
                }, 150);
            });
            
            element.addEventListener('mouseleave', () => {
                element.classList.remove('clicked');
            });
        });
    }
    
    // 设置粒子系统
    setupParticleSystem() {
        this.createParticleContainer();
        this.startParticleAnimation();
    }
    
    // 创建粒子容器
    createParticleContainer() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        document.body.appendChild(particleContainer);
        this.particleContainer = particleContainer;
    }
    
    // 开始粒子动画
    startParticleAnimation() {
        setInterval(() => {
            this.createParticle();
        }, 2000);
    }
    
    // 创建单个粒子
    createParticle() {
        if (!this.particleContainer) return;
        
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 10;
        const endY = -10;
        const duration = Math.random() * 3 + 2;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(212, 175, 55, 0.6);
            border-radius: 50%;
            left: ${startX}px;
            top: ${startY}px;
            animation: particleFloat ${duration}s linear forwards;
        `;
        
        this.particleContainer.appendChild(particle);
        
        // 动画结束后移除粒子
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, duration * 1000);
    }
    
    // 设置打字机效果
    setupTypingEffect() {
        const typingElements = document.querySelectorAll('[data-typing]');
        typingElements.forEach(element => {
            const text = element.textContent;
            const speed = element.dataset.typingSpeed || 100;
            this.startTypingEffect(element, text, speed);
        });
    }
    
    // 开始打字机效果
    startTypingEffect(element, text, speed) {
        element.textContent = '';
        element.style.borderRight = '2px solid #d4af37';
        
        let i = 0;
        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                // 打字完成后闪烁光标
                setInterval(() => {
                    element.style.borderRight = element.style.borderRight === 'none' ? '2px solid #d4af37' : 'none';
                }, 500);
            }
        };
        
        type();
    }
    
    // 添加悬停效果
    addHoverEffect(element, effectClass) {
        element.classList.add(effectClass);
    }
    
    // 移除悬停效果
    removeHoverEffect(element, effectClass) {
        element.classList.remove(effectClass);
    }
    
    // 创建水波纹效果
    createRippleEffect(event, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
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
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    // 添加自定义动画
    addCustomAnimation(name, keyframes, options = {}) {
        const animation = document.createElement('style');
        animation.textContent = `
            @keyframes ${name} {
                ${keyframes}
            }
        `;
        document.head.appendChild(animation);
        this.animations.set(name, animation);
    }
    
    // 触发自定义动画
    triggerCustomAnimation(element, animationName, duration = 1000) {
        element.style.animation = `${animationName} ${duration}ms ease`;
        
        element.addEventListener('animationend', () => {
            element.style.animation = '';
        }, { once: true });
    }
    
    // 创建烟花效果
    createFireworks(x, y) {
        const colors = ['#d4af37', '#dc143c', '#8b4513', '#f4e4bc'];
        
        for (let i = 0; i < 20; i++) {
            const firework = document.createElement('div');
            const color = colors[Math.floor(Math.random() * colors.length)];
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = Math.random() * 5 + 2;
            
            firework.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: ${color};
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
                z-index: 10000;
            `;
            
            document.body.appendChild(firework);
            
            const animation = firework.animate([
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${Math.cos(angle) * velocity * 50}px, ${Math.sin(angle) * velocity * 50}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1000,
                easing: 'ease-out'
            });
            
            animation.onfinish = () => {
                firework.remove();
            };
        }
    }
    
    // 创建文字打字机效果
    createTypewriterEffect(element, text, speed = 100) {
        element.textContent = '';
        element.style.borderRight = '2px solid #d4af37';
        
        let i = 0;
        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                // 打字完成后闪烁光标
                const blink = setInterval(() => {
                    element.style.borderRight = element.style.borderRight === 'none' ? '2px solid #d4af37' : 'none';
                }, 500);
                
                // 5秒后停止闪烁
                setTimeout(() => {
                    clearInterval(blink);
                    element.style.borderRight = 'none';
                }, 5000);
            }
        };
        
        type();
    }
    
    // 创建数字计数动画
    createCountAnimation(element, target, duration = 2000) {
        const start = parseInt(element.textContent) || 0;
        const increment = (target - start) / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= target) || (increment < 0 && current <= target)) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
    
    // 创建进度条动画
    createProgressAnimation(element, target, duration = 1000) {
        element.style.width = '0%';
        
        const startTime = performance.now();
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const width = progress * target;
            
            element.style.width = `${width}%`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    // 创建3D翻转效果
    create3DFlip(element, duration = 600) {
        element.style.transformStyle = 'preserve-3d';
        element.style.transition = `transform ${duration}ms ease-in-out`;
        
        element.style.transform = 'rotateY(180deg)';
        
        setTimeout(() => {
            element.style.transform = 'rotateY(0deg)';
        }, duration / 2);
    }
    
    // 创建弹跳效果
    createBounceEffect(element) {
        element.classList.add('animate-bounceIn');
        
        setTimeout(() => {
            element.classList.remove('animate-bounceIn');
        }, 800);
    }
    
    // 创建摇摆效果
    createWobbleEffect(element) {
        element.classList.add('animate-wobble');
        
        setTimeout(() => {
            element.classList.remove('animate-wobble');
        }, 1000);
    }
    
    // 创建发光效果
    createGlowEffect(element, duration = 2000) {
        element.classList.add('animate-glow');
        
        setTimeout(() => {
            element.classList.remove('animate-glow');
        }, duration);
    }
    
    // 创建脉冲效果
    createPulseEffect(element, duration = 1000) {
        element.classList.add('animate-pulse');
        
        setTimeout(() => {
            element.classList.remove('animate-pulse');
        }, duration);
    }
    
    // 清理动画
    cleanup() {
        if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
        }
        
        this.animations.forEach(animation => {
            if (animation.parentNode) {
                animation.parentNode.removeChild(animation);
            }
        });
        
        if (this.particleContainer && this.particleContainer.parentNode) {
            this.particleContainer.parentNode.removeChild(this.particleContainer);
        }
    }
}

// 创建全局动画控制器实例
const animationController = new AnimationController();

// 页面加载完成后初始化动画
document.addEventListener('DOMContentLoaded', function() {
    // 为轮播图添加特殊动画
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
        slide.addEventListener('animationend', () => {
            const content = slide.querySelector('.slide-content');
            if (content) {
                content.style.animation = 'none';
                setTimeout(() => {
                    content.style.animation = 'fadeInUp 1s ease-out';
                }, 10);
            }
        });
    });
    
    // 为功能卡片添加进入动画
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-slideInUp');
    });
    
    // 为知识卡片添加进入动画
    const knowledgeCards = document.querySelectorAll('.knowledge-card');
    knowledgeCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('animate-fadeIn');
    });
});

// 页面卸载时清理动画
window.addEventListener('beforeunload', () => {
    animationController.cleanup();
});

// 导出动画控制器供其他文件使用
window.animationController = animationController;
