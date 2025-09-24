// 问答答题系统JavaScript文件

// 题目数据
const quizData = [
    {
        id: 1,
        question: "下列哪个是中国的传统节日？",
        options: ["圣诞节", "春节", "万圣节", "感恩节"],
        correct: 1,
        explanation: "春节是中华民族最重要的传统节日，象征着新的开始和家庭团聚。"
    },
    {
        id: 2,
        question: "中国古代四大发明不包括以下哪一项？",
        options: ["造纸术", "指南针", "火药", "望远镜"],
        correct: 3,
        explanation: "中国古代四大发明是造纸术、指南针、火药和印刷术，望远镜是西方发明的。"
    },
    {
        id: 3,
        question: "《论语》是哪位思想家的著作？",
        options: ["老子", "孔子", "孟子", "庄子"],
        correct: 1,
        explanation: "《论语》是记录孔子及其弟子言行的儒家经典著作。"
    },
    {
        id: 4,
        question: "中国古代建筑中，哪种结构最具特色？",
        options: ["石结构", "木结构", "砖结构", "混凝土结构"],
        correct: 1,
        explanation: "中国古代建筑以木结构体系著称，体现了独特的建筑艺术和工艺技术。"
    },
    {
        id: 5,
        question: "下列哪首诗是李白的作品？",
        options: ["《静夜思》", "《春晓》", "《登鹳雀楼》", "《悯农》"],
        correct: 0,
        explanation: "《静夜思》是李白的著名诗作，表达了诗人对故乡的思念之情。"
    },
    {
        id: 6,
        question: "中国传统的'文房四宝'不包括以下哪一项？",
        options: ["笔", "墨", "纸", "砚台"],
        correct: 3,
        explanation: "文房四宝是笔、墨、纸、砚，砚台是'砚'的另一种说法，所以这个选项是错误的。"
    },
    {
        id: 7,
        question: "下列哪个朝代被称为'盛世'？",
        options: ["秦朝", "汉朝", "唐朝", "明朝"],
        correct: 2,
        explanation: "唐朝被称为'盛世'，是中国历史上政治、经济、文化高度繁荣的时期。"
    },
    {
        id: 8,
        question: "中国传统的'五行'不包括以下哪一项？",
        options: ["金", "木", "水", "风"],
        correct: 3,
        explanation: "中国传统五行是金、木、水、火、土，风不属于五行之一。"
    },
    {
        id: 9,
        question: "下列哪个是中国的传统戏曲？",
        options: ["京剧", "芭蕾舞", "歌剧", "音乐剧"],
        correct: 0,
        explanation: "京剧是中国的传统戏曲艺术，被誉为'国粹'。"
    },
    {
        id: 10,
        question: "中国古代的'丝绸之路'主要连接哪两个地区？",
        options: ["中国与欧洲", "中国与非洲", "中国与美洲", "中国与澳洲"],
        correct: 0,
        explanation: "丝绸之路是古代连接中国与欧洲的重要贸易通道，促进了东西方文化交流。"
    }
];

// 答题状态
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let timeLeft = 30; // 每题30秒
let timerInterval;

// 初始化答题系统
function initQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    score = 0;
    timeLeft = 30;
    
    // 重置UI
    updateProgress();
    updateScore();
    loadQuestion();
    startTimer();
    
    // 重置按钮状态
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = false;
}

// 加载题目
function loadQuestion() {
    if (currentQuestionIndex >= quizData.length) {
        showQuizResults();
        return;
    }
    
    const question = quizData[currentQuestionIndex];
    const questionTitle = document.getElementById('question-title');
    const optionsContainer = document.getElementById('options-container');
    
    if (questionTitle) {
        questionTitle.textContent = `${currentQuestionIndex + 1}. ${question.question}`;
    }
    
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.onclick = () => selectOption(index);
            
            // 如果已经选择过，显示选择状态
            if (userAnswers[currentQuestionIndex] !== undefined) {
                if (userAnswers[currentQuestionIndex] === index) {
                    optionElement.classList.add('selected');
                }
            }
            
            optionsContainer.appendChild(optionElement);
        });
    }
    
    // 重置计时器
    timeLeft = 30;
    updateTimer();
}

// 选择选项
function selectOption(optionIndex) {
    // 移除之前的选择
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.remove('selected');
    });
    
    // 添加当前选择
    options[optionIndex].classList.add('selected');
    
    // 保存答案
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // 检查答案是否正确
    const question = quizData[currentQuestionIndex];
    if (optionIndex === question.correct) {
        score += 10; // 每题10分
        updateScore();
        
        // 显示正确答案动画
        options[optionIndex].classList.add('correct');
        setTimeout(() => {
            options[optionIndex].classList.remove('correct');
        }, 1000);
    } else {
        // 显示错误答案动画
        options[optionIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
        
        setTimeout(() => {
            options[optionIndex].classList.remove('incorrect');
            options[question.correct].classList.remove('correct');
        }, 2000);
    }
    
    // 自动进入下一题
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// 下一题
function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        updateProgress();
        loadQuestion();
        startTimer();
        
        // 更新按钮状态
        const prevBtn = document.getElementById('prev-btn');
        if (prevBtn) prevBtn.disabled = false;
        
        if (currentQuestionIndex === quizData.length - 1) {
            const nextBtn = document.getElementById('next-btn');
            if (nextBtn) nextBtn.textContent = '完成答题';
        }
    } else {
        showQuizResults();
    }
}

// 上一题
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        updateProgress();
        loadQuestion();
        startTimer();
        
        // 更新按钮状态
        if (currentQuestionIndex === 0) {
            const prevBtn = document.getElementById('prev-btn');
            if (prevBtn) prevBtn.disabled = true;
        }
        
        const nextBtn = document.getElementById('next-btn');
        if (nextBtn) nextBtn.textContent = '下一题';
    }
}

// 更新进度
function updateProgress() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    
    if (progressFill) {
        const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    if (progressText) {
        progressText.textContent = `${currentQuestionIndex + 1} / ${quizData.length}`;
    }
}

// 更新分数
function updateScore() {
    const scoreElement = document.getElementById('current-score');
    if (scoreElement) {
        scoreElement.textContent = score;
        
        // 添加分数变化动画
        scoreElement.classList.add('animate-bounceIn');
        setTimeout(() => {
            scoreElement.classList.remove('animate-bounceIn');
        }, 600);
    }
}

// 开始计时器
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    updateTimer();
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimer();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // 时间到，自动进入下一题
            nextQuestion();
        }
    }, 1000);
}

// 更新计时器显示
function updateTimer() {
    // 这里可以添加计时器UI更新逻辑
    // 由于HTML中没有计时器元素，暂时不实现
}

// 显示答题结果
function showQuizResults() {
    clearInterval(timerInterval);
    
    const totalQuestions = quizData.length;
    const correctAnswers = userAnswers.filter((answer, index) => 
        answer === quizData[index].correct
    ).length;
    
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // 创建结果模态框
    const resultModal = document.createElement('div');
    resultModal.className = 'quiz-result-modal';
    resultModal.innerHTML = `
        <div class="result-content">
            <div class="result-header">
                <i class="fas fa-trophy"></i>
                <h2>答题完成！</h2>
            </div>
            <div class="result-stats">
                <div class="stat-item">
                    <span class="stat-value">${correctAnswers}</span>
                    <span class="stat-label">正确答案</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${totalQuestions}</span>
                    <span class="stat-label">总题数</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${percentage}%</span>
                    <span class="stat-label">正确率</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${score}</span>
                    <span class="stat-label">获得积分</span>
                </div>
            </div>
            <div class="result-message">
                ${getResultMessage(percentage)}
            </div>
            <div class="result-actions">
                <button class="result-btn" onclick="restartQuiz()">重新答题</button>
                <button class="result-btn" onclick="closeResultModal()">关闭</button>
            </div>
        </div>
    `;
    
    // 添加样式
    resultModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    // 添加结果内容样式
    const style = document.createElement('style');
    style.textContent = `
        .quiz-result-modal .result-content {
            background: white;
            border-radius: 20px;
            padding: 40px;
            text-align: center;
            max-width: 500px;
            width: 90%;
            animation: scaleIn 0.5s ease;
        }
        
        .quiz-result-modal .result-header {
            margin-bottom: 30px;
        }
        
        .quiz-result-modal .result-header i {
            font-size: 4rem;
            color: #d4af37;
            margin-bottom: 20px;
        }
        
        .quiz-result-modal .result-header h2 {
            font-size: 2rem;
            color: #2c3e50;
            margin: 0;
        }
        
        .quiz-result-modal .result-stats {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            margin-bottom: 30px;
        }
        
        .quiz-result-modal .stat-item {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            padding: 20px;
            border-radius: 15px;
        }
        
        .quiz-result-modal .stat-value {
            display: block;
            font-size: 2rem;
            font-weight: 700;
            color: #d4af37;
            margin-bottom: 5px;
        }
        
        .quiz-result-modal .stat-label {
            color: #7f8c8d;
            font-size: 0.9rem;
        }
        
        .quiz-result-modal .result-message {
            font-size: 1.2rem;
            color: #2c3e50;
            margin-bottom: 30px;
            line-height: 1.6;
        }
        
        .quiz-result-modal .result-actions {
            display: flex;
            gap: 15px;
            justify-content: center;
        }
        
        .quiz-result-modal .result-btn {
            padding: 12px 30px;
            border: none;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .quiz-result-modal .result-btn:first-child {
            background: linear-gradient(135deg, #d4af37 0%, #f4e4bc 100%);
            color: white;
        }
        
        .quiz-result-modal .result-btn:last-child {
            background: #e9ecef;
            color: #6c757d;
        }
        
        .quiz-result-modal .result-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(resultModal);
    
    // 保存积分到本地存储（累计到签到总积分）
    const currentPoints = utils.storage.get('userPoints') || 0;
    const newTotal = currentPoints + score;
    utils.storage.set('userPoints', newTotal);
    
    // 更新签到页面的积分显示
    updateCheckinPoints();
}

// 获取结果消息
function getResultMessage(percentage) {
    if (percentage >= 90) {
        return "太棒了！您对中华传统文化有着深厚的了解，是真正的文化传承者！";
    } else if (percentage >= 70) {
        return "很好！您对传统文化有一定的了解，继续学习会有更大的收获！";
    } else if (percentage >= 50) {
        return "不错！您已经掌握了一些传统文化知识，建议多学习相关内容。";
    } else {
        return "加油！传统文化博大精深，多学习多了解，您一定会有更大的进步！";
    }
}

// 重新开始答题
function restartQuiz() {
    closeResultModal();
    initQuiz();
}

// 关闭结果模态框
function closeResultModal() {
    const modal = document.querySelector('.quiz-result-modal');
    if (modal) {
        modal.remove();
    }
}

// 更新签到页面的积分显示
function updateCheckinPoints() {
    const totalPointsElement = document.getElementById('total-points');
    if (totalPointsElement) {
        const currentPoints = utils.storage.get('userPoints') || 0;
        totalPointsElement.textContent = currentPoints;
    }
}

// 页面加载完成后初始化答题系统
document.addEventListener('DOMContentLoaded', function() {
    // 如果页面包含答题区域，则初始化答题系统
    if (document.getElementById('quiz')) {
        initQuiz();
    }
});

// 导出函数供HTML调用
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.restartQuiz = restartQuiz;
window.closeResultModal = closeResultModal;
