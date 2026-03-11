// State management
let currentQuestionIndex = 0;
let scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
let shuffledQuestions = [];

const appDiv = document.getElementById('app');

// Options with weights
const answerOptions = [
    { label: 'とてもそう思う', weight: 3, icon: 'favorite' },
    { label: 'まあそう思う', weight: 2, icon: 'thumb_up' },
    { label: 'どちらでもない', weight: 1, icon: 'sentiment_neutral' },
    { label: 'あまりそう思わない', weight: 0, icon: 'thumb_down' },
    { label: '全くそう思わない', weight: -1, icon: 'close' }
];

// Initialize application
function initApp() {
    renderStartScreen();
}

// Reset and start test
function startTest() {
    // Reset scores
    scores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    currentQuestionIndex = 0;
    
    // Shuffle questions
    shuffledQuestions = [...questionsData].sort(() => Math.random() - 0.5);
    
    renderQuestionScreen();
}

function resetTest() {
    initApp();
}

// Screens
function renderStartScreen() {
    appDiv.innerHTML = `
        <div class="bg-white/80 rounded-3xl p-8 md:p-12 border-4 border-primary/30 relative overflow-hidden max-w-4xl w-full shadow-2xl fade-in mix-blend-normal">
            <div class="absolute -top-10 -right-10 opacity-10">
                <span class="material-symbols-outlined text-[200px] rotate-12 text-primary">local_activity</span>
            </div>
            
            <div class="flex flex-col md:flex-row items-center gap-10 relative z-10">
                <div class="w-full md:w-1/2 rounded-2xl border-8 border-white shadow-xl rotate-[-2deg] overflow-hidden aspect-square bg-primary/10 relative">
                    <!-- Decorative elements -->
                    <div class="absolute top-2 left-2 right-2 bottom-2 border-2 border-dashed border-primary/40 rounded-xl z-0 pointer-events-none"></div>
                    <div class="absolute top-0 left-0 w-full h-full flex items-center justify-center p-6">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnKj5AMlBQt_2X1jRPIz_YwexLgm4gflsXUZRhlw2kBep1TP8OWrNLVafe2qKpu9gYJvRfIiOZa82fdCg4_cJcG18i2kj8_SBvosIBsjKGWCpULyNouvMX6IXYsUX_XMEI1JyvEyl71T-Q5tJfk4koE_7272uDk4KRU94RNBZ2aakVH_9rQmO7Ef7tehDHEpM-ipypJsESHaMQuA9C92ZPEIZ3xUg0PVf64HHrnYfBVxFM667NIbyHjqlIhEemP84plFEzm7PMGzo" alt="Diagnostic Tool Cover" class="w-full h-full object-cover rounded-lg shadow-md" style="object-position: center;" />
                    </div>
                </div>
                
                <div class="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
                    <span class="inline-block px-4 py-1.5 bg-primary/20 text-primary border-2 border-primary/30 text-xs font-black rounded-full w-max mx-auto md:mx-0 tracking-wider">
                        PERSONALITY & JOB TEST
                    </span>
                    
                    <h1 class="text-4xl md:text-5xl font-black text-slate-800 leading-tight">
                        あなたの<br/>
                        <span class="text-primary italic">「隠れた才能」</span><br/>
                        を見つけよう
                    </h1>
                    
                    <p class="text-lg text-slate-600 font-medium bg-white/50 p-4 rounded-xl border border-primary/10">
                        心理学に基づいた50の質問から、あなたの性格傾向（RIASEC）を分析し、最も輝ける適職を導き出します。
                    </p>
                    
                    <div class="flex flex-wrap gap-4 justify-center md:justify-start mt-4">
                        <button onclick="startTest()" class="bg-primary hover:bg-primary/90 text-white font-black py-4 px-10 rounded-full shadow-xl shadow-primary/30 transition-all flex items-center gap-3 text-lg hover:scale-105">
                            <span class="material-symbols-outlined">auto_awesome</span>
                            診断をはじめる
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function handleAnswer(weight) {
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    scores[currentQuestion.type] += weight;
    
    // Animate exit
    const container = document.getElementById('question-container');
    container.classList.add('opacity-0', '-translate-x-10');
    
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {
            renderQuestionScreen();
        } else {
            renderResultScreen();
        }
    }, 300);
}

function renderQuestionScreen() {
    const progress = (currentQuestionIndex / shuffledQuestions.length) * 100;
    const q = shuffledQuestions[currentQuestionIndex];
    
    let optionsHtml = answerOptions.map(opt => `
        <button onclick="handleAnswer(${opt.weight})" class="w-full bg-white border-4 border-primary/20 text-slate-700 font-bold py-4 px-6 rounded-2xl hover:bg-primary/10 hover:border-primary/50 transition-all flex items-center gap-4 text-left group">
            <span class="material-symbols-outlined text-primary/50 group-hover:text-primary transition-colors text-2xl">${opt.icon}</span>
            <span class="text-lg">${opt.label}</span>
        </button>
    `).join('');

    appDiv.innerHTML = `
        <div class="bg-white/80 rounded-3xl p-8 md:p-12 border-4 border-primary/30 w-full max-w-3xl mx-auto shadow-2xl relative">
            <!-- Progress -->
            <div class="mb-10">
                <div class="flex justify-between items-end mb-2">
                    <span class="text-primary font-black text-sm uppercase tracking-widest">Question</span>
                    <span class="text-primary font-black text-2xl">${currentQuestionIndex + 1} <span class="text-sm text-slate-400">/ ${shuffledQuestions.length}</span></span>
                </div>
                <div class="w-full h-4 bg-primary/10 rounded-full overflow-hidden border border-primary/20 p-0.5">
                    <div class="h-full bg-gradient-to-r from-[#f04299] to-[#fce7f3] rounded-full transition-all duration-500 ease-out relative" style="width: ${progress}%">
                        <!-- Sparkle on progress edge -->
                        <div class="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(240,66,153,0.8)]"></div>
                    </div>
                </div>
            </div>
            
            <div id="question-container" class="transition-all duration-300 transform translate-x-0 opacity-100">
                <h2 class="text-2xl md:text-3xl font-black text-slate-800 mb-10 leading-relaxed text-center min-h-[5rem] flex items-center justify-center">
                    「${q.text}」
                </h2>
                
                <div class="flex flex-col gap-4">
                    ${optionsHtml}
                </div>
            </div>
        </div>
    `;
}

function renderResultScreen() {
    // Find highest score
    let maxType = 'R';
    let maxScore = -999;
    
    for (const [type, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            maxType = type;
        }
    }
    
    const result = resultsData.find(r => r.pattern === maxType);
    
    // Sort scores for radar chart (R-I-A-S-E-C order)
    const chartData = [scores.R, scores.I, scores.A, scores.S, scores.E, scores.C];
    
    let keywordsHtml = result.keywords.map(kw => `
        <span class="bg-primary/10 border-2 border-primary/30 text-primary px-4 py-1.5 rounded-full font-bold text-sm shadow-sm">
            #${kw}
        </span>
    `).join('');
    
    let jobsHtml = result.jobs.map(job => `
        <div class="bg-white border-4 border-primary/20 p-4 rounded-2xl text-center font-bold text-slate-700 shadow-sm flex flex-col items-center justify-center gap-2 relative overflow-hidden group hover:border-primary/50 transition-colors">
            <span class="material-symbols-outlined text-primary/40 group-hover:text-primary transition-colors text-3xl">work</span>
            <span class="relative z-10">${job}</span>
            <div class="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
    `).join('');

    appDiv.innerHTML = `
        <div class="bg-white/80 rounded-3xl p-6 md:p-12 border-4 border-primary/30 w-full max-w-5xl mx-auto shadow-2xl fade-in my-8">
            <div class="text-center mb-10 relative">
                <span class="material-symbols-outlined text-6xl text-primary mb-4 drop-shadow-md">workspace_premium</span>
                <p class="text-primary font-black tracking-widest text-sm uppercase mb-2">Your Result</p>
                <h2 class="text-3xl md:text-5xl font-black text-slate-800 leading-tight mb-6 relative inline-block">
                    ${result.title}
                    <!-- Decorative sparkle -->
                    <span class="material-symbols-outlined absolute -top-4 -right-6 text-primary text-2xl animate-spin-slow">temp_preferences_custom</span>
                </h2>
                
                <div class="flex flex-wrap justify-center gap-2 mb-8">
                    ${keywordsHtml}
                </div>
                
                <div class="bg-primary/5 p-6 md:p-8 rounded-3xl border border-primary/20 text-lg md:text-xl text-slate-700 leading-relaxed max-w-3xl mx-auto font-medium shadow-inner">
                    ${result.description}
                </div>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 items-center">
                <!-- Chart Info -->
                <div class="bg-white rounded-3xl p-6 border-4 border-primary/20 shadow-lg relative">
                    <h3 class="text-xl font-black text-slate-800 mb-6 flex items-center gap-2 border-b-2 border-primary/20 pb-4">
                        <span class="material-symbols-outlined text-primary">analytics</span>
                        性格バランス (RIASEC)
                    </h3>
                    <div class="relative h-[300px] w-full flex justify-center items-center">
                        <canvas id="resultChart"></canvas>
                    </div>
                </div>
                
                <!-- Jobs Info -->
                <div>
                    <h3 class="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary">stars</span>
                        おすすめの職業
                    </h3>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        ${jobsHtml}
                    </div>
                    
                    <div class="mt-10 pt-8 border-t-2 border-primary/10 text-center">
                        <p class="text-slate-500 text-sm mb-6 font-medium">※この結果は自己理解を深めるためのヒントとして活用してください。</p>
                        <button onclick="resetTest()" class="bg-white border-4 border-primary border-b-8 hover:bg-primary/5 text-primary font-black py-4 px-10 rounded-full transition-all flex items-center gap-3 justify-center mx-auto text-lg active:border-b-4 active:translate-y-1">
                            <span class="material-symbols-outlined">refresh</span>
                            もう一度診断する
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Inject custom animation style here for the sparkle
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes spin-slow {
            to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
        }
    `;
    document.head.appendChild(style);

    // Render Chart
    setTimeout(() => {
        const ctx = document.getElementById('resultChart').getContext('2d');
        
        // Define Custom Colors
        const brandColor = '#f04299'; // primary
        const brandColorAlpha = 'rgba(240, 66, 153, 0.4)';
        
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['魔法使い (R)', 'マッドサイエンティスト (I)', 'お姫様 (A)', '勇者 (S)', '嬢王様 (E)', '参謀 (C)'],
                datasets: [{
                    label: 'スコア',
                    data: chartData,
                    backgroundColor: brandColorAlpha,
                    borderColor: brandColor,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: brandColor,
                    pointHoverBackgroundColor: brandColor,
                    pointHoverBorderColor: '#fff',
                    borderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(240, 66, 153, 0.1)' },
                        grid: { color: 'rgba(240, 66, 153, 0.1)' },
                        pointLabels: {
                            font: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: 'bold' },
                            color: '#475569'
                        },
                        ticks: {
                            display: false, // hide scale numbers
                            beginAtZero: true
                        }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: 'rgba(34, 16, 25, 0.9)',
                        titleFont: { family: "'Plus Jakarta Sans', sans-serif", size: 13 },
                        bodyFont: { family: "'Plus Jakarta Sans', sans-serif", size: 14, weight: 'bold' },
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false
                    }
                }
            }
        });
    }, 100);
}

// Start app on load
document.addEventListener('DOMContentLoaded', initApp);
