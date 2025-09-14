// Application data
const appData = {
  courseInfo: {
    title: "從生活學投資，跟著巴菲特學價值投資",
    instructor: "耐力財富教練-Iverson",
    description: "透過巴菲特的投資智慧，學習長期價值投資策略"
  },
  buffettQuotes: [
    "別人恐懼時貪婪，別人貪婪時恐懼",
    "投資的第一條規則是不要賠錢，第二條規則是千萬不要忘記第一條規則",
    "時間是優秀企業的朋友，是平庸企業的敵人",
    "價格是你付出的，價值是你得到的",
    "買股票就像買公司的一部分，要選擇你願意長期持有的公司",
    "在你理解之前，不要投資",
    "最好的投資，就是投資自己",
    "複利是世界第八大奇蹟，懂它的人賺錢，不懂它的人付錢",
    "如果你不願意持有一支股票十年，那就不要持有它十秒鐘",
    "你不會每年都更換房子、孩子和老婆。為什麼要賣出股票呢？",
    "想成為最優秀的人，就要向最優秀的人學習。",
    "投資者應該謹記，興奮和付費都是他們的敵人。",
    "時間是精彩事業的朋友，但卻是平庸事業的敵人。",
    "如果我們不能在自己有信心的範圍內找到需要的，我們不會擴大範圍。我們只會等待。",
    "第一大投資原則：獨立思考和內心的平靜。",
    "價格是你所付出的；價值是你所得到的。",
    "如果你不願意擁有一隻股票十年，那就不要考慮擁有它十分鐘。",
    "重要的是知道你知道些什麼，和知道你不知道些什麼。",
    "投資人並不需要做對很多事情，重要的是要能不犯重大的過錯。",
    "華爾街是靠不斷交易來賺錢，你則是靠不動如山來賺錢。",
    "只有潮退之時，你才會知道誰在裸泳。",
    "那些最好的買賣，剛開始的時候，從數字上看，幾乎都會告訴你不要買。",
    "如果你在錯誤的路上，奔跑也沒有用。",
    "風險來自於你不知道自己在做什麼"
  ],
  quoteExplanations: [
    "在市場恐慌時找到機會，在市場狂熱時保持理性",
    "保本是投資的基本原則，避免永久性損失",
    "選擇具有持久競爭優勢的優質企業",
    "投資要看企業的內在價值，而非市場價格",
    "投資就是成為企業的合夥人，要慎重選擇",
    "投資前要充分研究和了解投資標的",
    "不斷學習和提升投資能力是最好的投資",
    "時間和複利效應能創造驚人的財富增長",
    "長期投資思維，避免短期投機行為",
    "做好功課，了解投資風險和企業基本面"
  ],
  taiwanStockHistory: [
    {year: 1988, event: "開放證券公司設立", index: 1000},
    {year: 1990, event: "創下12682點史高後暴跌至2485點", index: 12682},
    {year: 1991, event: "核准第一家外國投資機構直接投資台股", index: 4600},
    {year: 1997, event: "亞洲金融風暴", index: 8000},
    {year: 2000, event: "網路泡沫", index: 10000},
    {year: 2008, event: "金融海嘯", index: 4000},
    {year: 2020, event: "疫情與科技股大漲", index: 12000},
    {year: 2024, event: "AI熱潮推動", index: 20000}
  ],
  popularStocks: [
    {
      code: "2330",
      name: "台積電",
      sector: "半導體",
      price: 1260,
      pe: 22.38,
      pb: 7.13,
      dividend_yield: 2.31
    },
    {
      code: "2317",
      name: "鴻海",
      sector: "電子製造",
      price: 217.50,
      pe: 16.59,
      pb: 2.07,
      dividend_yield: 3.5
    },
    {
      code: "2454",
      name: "聯發科",
      sector: "IC設計",
      price: 1485,
      pe: 22.26,
      pb: 6.29,
      dividend_yield: 3.98
    }
  ],
  quizQuestions: [
    {
      question: "巴菲特投資哲學中最重要的原則是什麼？",
      options: ["短期獲利", "價值投資", "技術分析", "消息面交易"],
      correct: 1,
      explanation: "巴菲特強調長期價值投資，購買被低估的優質企業並長期持有。"
    },
    {
      question: "什麼是護城河概念？",
      options: ["公司的債務", "競爭優勢", "股票價格", "市場規模"],
      correct: 1,
      explanation: "護城河指企業的競爭優勢，能夠保護企業免受競爭對手威脅。"
    },
    {
      question: "價值投資者最關注哪個指標？",
      options: ["股價走勢", "內在價值", "成交量", "技術指標"],
      correct: 1,
      explanation: "價值投資者關注企業的內在價值，當市價低於內在價值時買入。"
    }
  ]
};

// Global variables
let currentQuoteIndex = 0;
let portfolio = [];
let currentQuestionIndex = 0;
let quizAnswers = [];
let taiwanStockChart = null;
let portfolioChart = null;

// Utility functions
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Quote carousel functionality
function changeQuote(direction) {
  currentQuoteIndex += direction;
  if (currentQuoteIndex < 0) {
    currentQuoteIndex = appData.buffettQuotes.length - 1;
  } else if (currentQuoteIndex >= appData.buffettQuotes.length) {
    currentQuoteIndex = 0;
  }
  updateQuoteDisplay();
}

function updateQuoteDisplay() {
  const quoteCard = document.querySelector('.quote-card .quote-content');
  if (quoteCard) {
    quoteCard.innerHTML = `
      <blockquote>"${appData.buffettQuotes[currentQuoteIndex]}"</blockquote>
      <p class="quote-explanation">${appData.quoteExplanations[currentQuoteIndex]}</p>
    `;
  }
}

// Taiwan stock chart
function initTaiwanStockChart() {
  const ctx = document.getElementById('taiwanStockChart');
  if (!ctx) return;

  const data = {
    labels: appData.taiwanStockHistory.map(item => item.year),
    datasets: [{
      label: '加權指數',
      data: appData.taiwanStockHistory.map(item => item.index),
      borderColor: '#1FB8CD',
      backgroundColor: 'rgba(31, 184, 205, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#1FB8CD',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 6
    }]
  };

  const config = {
    type: 'line',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim()
          }
        }
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
          }
        },
        x: {
          ticks: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text-secondary').trim()
          },
          grid: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-border').trim()
          }
        }
      }
    }
  };

  taiwanStockChart = new Chart(ctx, config);
}

// Portfolio functionality
function addToPortfolio(code, name, price) {
  const existingStock = portfolio.find(stock => stock.code === code);
  if (existingStock) {
    existingStock.shares += 1;
  } else {
    portfolio.push({
      code,
      name,
      price,
      shares: 1
    });
  }
  updatePortfolioDisplay();
  updatePortfolioChart();
}

function removeFromPortfolio(code) {
  portfolio = portfolio.filter(stock => stock.code !== code);
  updatePortfolioDisplay();
  updatePortfolioChart();
}

function updatePortfolioDisplay() {
  const portfolioList = document.getElementById('portfolioList');
  if (!portfolioList) return;

  if (portfolio.length === 0) {
    portfolioList.innerHTML = '<p class="empty-portfolio">尚未新增任何股票</p>';
    return;
  }

  portfolioList.innerHTML = portfolio.map(stock => `
    <div class="portfolio-item">
      <div class="portfolio-item-info">
        <h5>${stock.code} ${stock.name}</h5>
        <p>數量: ${stock.shares} 股 | 單價: $${stock.price} | 總值: $${(stock.shares * stock.price).toLocaleString()}</p>
      </div>
      <button class="remove-btn" onclick="removeFromPortfolio('${stock.code}')">移除</button>
    </div>
  `).join('');
}

function updatePortfolioChart() {
  const ctx = document.getElementById('portfolioChart');
  if (!ctx || portfolio.length === 0) return;

  const data = {
    labels: portfolio.map(stock => `${stock.code} ${stock.name}`),
    datasets: [{
      data: portfolio.map(stock => stock.shares * stock.price),
      backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
      borderColor: '#ffffff',
      borderWidth: 2
    }]
  };

  const config = {
    type: 'doughnut',
    data: data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: getComputedStyle(document.documentElement).getPropertyValue('--color-text').trim(),
            padding: 15
          }
        }
      }
    }
  };

  if (portfolioChart) {
    portfolioChart.destroy();
  }
  portfolioChart = new Chart(ctx, config);
}

// Calculator functions
function calculateCompound() {
  const principal = parseFloat(document.getElementById('principal').value) || 0;
  const rate = parseFloat(document.getElementById('rate').value) || 0;
  const years = parseFloat(document.getElementById('years').value) || 0;

  if (principal <= 0 || rate <= 0 || years <= 0) {
    document.getElementById('compoundResult').innerHTML = '請輸入有效的數值';
    return;
  }

  const amount = principal * Math.pow(1 + rate / 100, years);
  const interest = amount - principal;

  document.getElementById('compoundResult').innerHTML = `
    <h4>計算結果</h4>
    <p>本金：NT$ ${principal.toLocaleString()}</p>
    <p>利息：NT$ ${interest.toLocaleString()}</p>
    <p><strong>總金額：NT$ ${amount.toLocaleString()}</strong></p>
  `;
}

function calculateYield() {
  const stockPrice = parseFloat(document.getElementById('stockPrice').value) || 0;
  const dividend = parseFloat(document.getElementById('dividend').value) || 0;

  if (stockPrice <= 0 || dividend < 0) {
    document.getElementById('yieldResult').innerHTML = '請輸入有效的數值';
    return;
  }

  const yieldRate = (dividend / stockPrice) * 100;

  document.getElementById('yieldResult').innerHTML = `
    <h4>計算結果</h4>
    <p>股票價格：NT$ ${stockPrice}</p>
    <p>年股息：NT$ ${dividend}</p>
    <p><strong>殖利率：${yieldRate.toFixed(2)}%</strong></p>
  `;
}

// Quiz functionality
function loadQuestion() {
  const question = appData.quizQuestions[currentQuestionIndex];
  
  document.getElementById('questionText').textContent = question.question;
  document.getElementById('questionCounter').textContent = `題目 ${currentQuestionIndex + 1} / ${appData.quizQuestions.length}`;
  
  const optionsContainer = document.getElementById('quizOptions');
  optionsContainer.innerHTML = question.options.map((option, index) => 
    `<button class="quiz-option" onclick="selectAnswer(${index})">${option}</button>`
  ).join('');
  
  document.getElementById('quizExplanation').classList.add('hidden');
  document.getElementById('nextBtn').disabled = true;
  document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
  
  // Update progress
  const progressPercentage = ((currentQuestionIndex + 1) / appData.quizQuestions.length) * 100;
  document.getElementById('progressFill').style.width = `${progressPercentage}%`;
}

function selectAnswer(selectedIndex) {
  const question = appData.quizQuestions[currentQuestionIndex];
  const options = document.querySelectorAll('.quiz-option');
  
  // Clear previous selections
  options.forEach(option => {
    option.classList.remove('selected', 'correct', 'incorrect');
  });
  
  // Mark selected answer
  options[selectedIndex].classList.add('selected');
  
  // Show correct/incorrect
  options[question.correct].classList.add('correct');
  if (selectedIndex !== question.correct) {
    options[selectedIndex].classList.add('incorrect');
  }
  
  // Show explanation
  const explanationDiv = document.getElementById('quizExplanation');
  explanationDiv.textContent = question.explanation;
  explanationDiv.classList.remove('hidden');
  
  // Record answer
  quizAnswers[currentQuestionIndex] = selectedIndex === question.correct;
  
  // Enable next button
  document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
  if (currentQuestionIndex < appData.quizQuestions.length - 1) {
    currentQuestionIndex++;
    loadQuestion();
  } else {
    showResults();
  }
}

function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    loadQuestion();
    
    // If previous question was answered, show the answer
    if (quizAnswers[currentQuestionIndex] !== undefined) {
      const question = appData.quizQuestions[currentQuestionIndex];
      const options = document.querySelectorAll('.quiz-option');
      
      // Find which answer was selected
      let selectedIndex = -1;
      for (let i = 0; i < question.options.length; i++) {
        if (quizAnswers[currentQuestionIndex] && i === question.correct) {
          selectedIndex = i;
          break;
        } else if (!quizAnswers[currentQuestionIndex] && i !== question.correct) {
          // This is more complex to determine which wrong answer was selected
          // For simplicity, just show the correct answer
          selectedIndex = question.correct;
          break;
        }
      }
      
      if (selectedIndex !== -1) {
        selectAnswer(selectedIndex);
      }
    }
  }
}

function showResults() {
  const correctAnswers = quizAnswers.filter(answer => answer === true).length;
  
  document.querySelector('.quiz-question').classList.add('hidden');
  document.getElementById('quizResults').classList.remove('hidden');
  document.getElementById('finalScore').textContent = correctAnswers;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  quizAnswers = [];
  document.querySelector('.quiz-question').classList.remove('hidden');
  document.getElementById('quizResults').classList.add('hidden');
  loadQuestion();
}

// Sharing functionality
function submitShare() {
  const authorName = document.getElementById('authorName').value.trim();
  const shareContent = document.getElementById('shareContent').value.trim();
  
  if (!authorName || !shareContent) {
    alert('請填寫姓名和心得內容');
    return;
  }
  
  const sharesList = document.getElementById('sharesList');
  const currentDate = new Date().toISOString().split('T')[0];
  
  const newShare = document.createElement('div');
  newShare.className = 'share-item';
  newShare.innerHTML = `
    <div class="share-header">
      <strong>${authorName}</strong>
      <span class="share-date">${currentDate}</span>
    </div>
    <p>${shareContent}</p>
  `;
  
  sharesList.insertBefore(newShare, sharesList.firstChild);
  
  // Clear form
  document.getElementById('authorName').value = '';
  document.getElementById('shareContent').value = '';
  
  alert('心得分享成功！');
}

// Smooth scrolling for navigation
document.addEventListener('DOMContentLoaded', function() {
  // Initialize charts
  initTaiwanStockChart();
  
  // Initialize quiz
  loadQuestion();
  
  // Initialize portfolio chart (empty initially)
  updatePortfolioChart();
  
  // Add smooth scrolling to navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      scrollToSection(targetId);
    });
  });
  
  // Auto-rotate quotes every 5 seconds
  setInterval(() => {
    changeQuote(1);
  }, 5000);
});

// Handle window resize for charts
window.addEventListener('resize', function() {
  if (taiwanStockChart) {
    taiwanStockChart.resize();
  }
  if (portfolioChart) {
    portfolioChart.resize();
  }
});

// Additional interactive features

// Add click effects to cards
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('concept-card') || e.target.classList.contains('tool-card')) {
    e.target.style.transform = 'scale(0.98)';
    setTimeout(() => {
      e.target.style.transform = '';
    }, 150);
  }
});

// Highlight active navigation link based on scroll position
window.addEventListener('scroll', function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').substring(1) === current) {
      link.classList.add('active');
    }
  });
});

// Add loading states for calculators
function showCalculatorLoading(resultElementId) {
  document.getElementById(resultElementId).innerHTML = '計算中...';
  setTimeout(() => {
    if (resultElementId === 'compoundResult') {
      calculateCompound();
    } else if (resultElementId === 'yieldResult') {
      calculateYield();
    }
  }, 500);
}

// Enhanced form validation
function validateForm(formType) {
  if (formType === 'compound') {
    const principal = document.getElementById('principal').value;
    const rate = document.getElementById('rate').value;
    const years = document.getElementById('years').value;
    
    if (!principal || !rate || !years) {
      alert('請填寫所有必填欄位');
      return false;
    }
    
    if (principal <= 0 || rate <= 0 || years <= 0) {
      alert('請輸入正數');
      return false;
    }
  }
  
  return true;
}