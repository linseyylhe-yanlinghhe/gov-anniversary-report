/* ============================================================
   GOV 2周年庆报告 — 交互式图表与交互逻辑
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

    // Chart.js 全局默认配置
    Chart.defaults.font.family = "'Noto Sans SC', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = '#1a1a2e';
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.padding = 16;

    // ========================================================
    // 1. 成本构成饼图
    // ========================================================
    new Chart(document.getElementById('costPieChart'), {
        type: 'doughnut',
        data: {
            labels: ['徽章成本', '俄罗斯运费', '美国运费', '其它运费', '快递盒'],
            datasets: [{
                data: [626, 400, 640, 160, 20],
                backgroundColor: [
                    '#1a237e', '#3949ab', '#5c6bc0', '#7986cb', '#9fa8da'
                ],
                borderColor: '#fff',
                borderWidth: 3,
                hoverOffset: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { padding: 14, font: { size: 12 } } },
                tooltip: {
                    callbacks: {
                        label: function(ctx) {
                            const total = ctx.dataset.data.reduce((a,b) => a+b, 0);
                            const pct = (ctx.parsed / total * 100).toFixed(1);
                            return ` ${ctx.label}: ${ctx.parsed}元 (${pct}%)`;
                        }
                    }
                }
            },
            cutout: '55%',
            animation: { animateRotate: true, duration: 1200 }
        }
    });

    // ========================================================
    // 2. 各地区物流费用柱状图
    // ========================================================
    new Chart(document.getElementById('shipBarChart'), {
        type: 'bar',
        data: {
            labels: ['俄罗斯 (10件)', '美国 (8件)', '其它 (2件)', '快递盒 (20个)'],
            datasets: [{
                label: '运费（元）',
                data: [400, 640, 160, 20],
                backgroundColor: ['#c62828', '#1565c0', '#2e7d32', '#ff8f00'],
                borderRadius: 8,
                barThickness: 40
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        afterLabel: function(ctx) {
                            const unitPrices = [40, 80, 80, 1];
                            return `单价: ${unitPrices[ctx.dataIndex]}元`;
                        }
                    }
                }
            },
            scales: {
                x: { grid: { color: '#f0f0f0' }, beginAtZero: true },
                y: { grid: { display: false } }
            },
            animation: { duration: 1000, easing: 'easeOutQuart' }
        }
    });

    // ========================================================
    // 3. 徽章采购柱状图
    // ========================================================
    new Chart(document.getElementById('badgeBarChart'), {
        type: 'bar',
        data: {
            labels: ['卡蜜拉-小', '雷文', '卡蜜拉-大'],
            datasets: [
                {
                    label: '数量（个）',
                    data: [12, 25, 13],
                    backgroundColor: '#1a237e',
                    borderRadius: 8,
                    barThickness: 30,
                    yAxisID: 'y'
                },
                {
                    label: '合计总价（元）',
                    data: [132, 325, 169],
                    backgroundColor: '#ff6f00',
                    borderRadius: 8,
                    barThickness: 30,
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' },
                tooltip: {
                    callbacks: {
                        afterLabel: function(ctx) {
                            const prices = [11, 13, 13];
                            if (ctx.datasetIndex === 0) {
                                return `单价: ${prices[ctx.dataIndex]}元`;
                            }
                            return '';
                        }
                    }
                }
            },
            scales: {
                y: { type: 'linear', position: 'left', title: { display: true, text: '数量（个）' }, grid: { color: '#f0f0f0' } },
                y1: { type: 'linear', position: 'right', title: { display: true, text: '总价（元）' }, grid: { display: false } },
                x: { grid: { display: false } }
            },
            animation: { duration: 1000, delay: function(ctx) { return ctx.dataIndex * 150; } }
        }
    });

    // ========================================================
    // 4. 历史徽章消耗趋势
    // ========================================================
    new Chart(document.getElementById('badgeHistoryChart'), {
        type: 'line',
        data: {
            labels: ['2024圣诞树', '2025一周年庆', '2026双旦', '2026二周年庆(计划)'],
            datasets: [{
                label: '消耗量（枚）',
                data: [11, 8, 15, 20],
                borderColor: '#1a237e',
                backgroundColor: 'rgba(26,35,126,0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.35,
                pointBackgroundColor: ['#7986cb', '#5c6bc0', '#3949ab', '#ff6f00'],
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 8,
                pointHoverRadius: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, max: 25, grid: { color: '#f0f0f0' } },
                x: { grid: { display: false } }
            },
            animation: { duration: 1500, easing: 'easeOutQuart' }
        }
    });

    // ========================================================
    // 5. 艾姆勒运费曲线
    // ========================================================
    const imlWeights = [0.1,0.2,0.3,0.4,0.5,0.6,0.7,0.8,0.9,1.0,1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9];
    const imlPrices = [34,36,39,42,45,49,52,56,59,63,66,70,74,78,82,86,89,93,96];

    const imlCtx = document.getElementById('imlCurveChart');
    if (imlCtx) {
        new Chart(imlCtx, {
            type: 'line',
            data: {
                labels: imlWeights.map(w => w + 'kg'),
                datasets: [{
                    label: '运费 (RMB)',
                    data: imlPrices,
                    borderColor: '#1a237e',
                    backgroundColor: 'rgba(57,73,171,0.12)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.3,
                    pointBackgroundColor: function(ctx) {
                        return ctx.dataIndex === 4 ? '#ff6f00' : '#3949ab';
                    },
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: function(ctx) {
                        return ctx.dataIndex === 4 ? 10 : 4;
                    },
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            title: function(items) {
                                return '重量: ' + imlWeights[items[0].dataIndex] + ' KG';
                            },
                            label: function(ctx) {
                                return '运费: ' + ctx.parsed.y + ' 元';
                            }
                        }
                    },
                    annotation: {}
                },
                scales: {
                    y: { title: { display: true, text: '运费 (RMB)' }, grid: { color: '#f0f0f0' } },
                    x: { title: { display: true, text: '重量 (KG)' }, grid: { display: false }, ticks: { maxTicksLimit: 10 } }
                },
                animation: { duration: 1500, easing: 'easeOutQuart' }
            }
        });
    }

    // ========================================================
    // 6. IML 价格表填充
    // ========================================================
    const imlPricingData = [
        [0.1, 34, 2.0, 104, 4.5, 201, 7.5, 306],
        [0.2, 36, 2.5, 129, 5.0, 218, 8.0, 338],
        [0.3, 39, 3.0, 139, 5.5, 241, 8.5, 350],
        [0.4, 42, 3.5, 161, 6.0, 258, 9.0, 368],
        [0.5, 45, 4.0, 178, 6.5, 279, 9.5, 385],
    ];
    const imlBody = document.getElementById('iml-pricing-body');
    if (imlBody) {
        imlPricingData.forEach(row => {
            const tr = document.createElement('tr');
            row.forEach(val => {
                const td = document.createElement('td');
                td.textContent = val;
                tr.appendChild(td);
            });
            imlBody.appendChild(tr);
        });
        // Add special pricing rows
        const specialRows = [
            ['10KG', '398', '10-20KG', '38元/KG', '21-30KG', '35元/KG', '', '']
        ];
        specialRows.forEach(row => {
            const tr = document.createElement('tr');
            tr.classList.add('total-row');
            row.forEach(val => {
                const td = document.createElement('td');
                td.textContent = val;
                tr.appendChild(td);
            });
            imlBody.appendChild(tr);
        });
    }

    // ========================================================
    // 7. 云途报价表填充
    // ========================================================
    const yuntuData = [
        ['美国', '5-8工作日', '0＜W≤0.25', '97', '17', '费率0.7%'],
        ['美国', '5-8工作日', '0.25＜W≤0.5', '97', '17', '费率0.7%'],
        ['美国', '5-8工作日', '0.5＜W≤1', '97', '17', '费率0.7%'],
        ['美国', '5-8工作日', '1＜W≤5', '99', '17', '费率0.7%'],
        ['英国', '3-5工作日', '0＜W≤0.3', '78', '18', '费率0.7%'],
        ['英国', '3-5工作日', '0.3＜W≤0.5', '84', '18', '费率0.7%'],
        ['英国', '3-5工作日', '0.5＜W≤1', '84', '18', '费率0.7%'],
        ['英国', '3-5工作日', '1＜W≤5', '86', '18', '费率0.7%'],
        ['德国', '5-8工作日', '0＜W≤5', '117', '25', '费率0.7%'],
        ['法国', '3-5工作日', '0＜W≤0.25', '96', '26', '费率0.7%'],
        ['法国', '3-5工作日', '0.25＜W≤5', '100', '27', '费率0.7%'],
        ['加拿大', '5-7工作日', '0＜W≤0.15', '111', '25', '费率0.7%'],
        ['加拿大', '5-7工作日', '0.5＜W≤1', '117', '25', '费率0.7%'],
        ['澳大利亚', '5-8工作日', '0＜W≤0.25', '100', '20', '费率0.7%'],
        ['日本', '4-7工作日', '0＜W≤0.3', '62', '15', '费率0.7%'],
        ['日本', '4-7工作日', '0.3＜W≤1', '65', '15', '费率0.7%'],
    ];
    const ytBody = document.getElementById('yuntu-pricing-body');
    if (ytBody) {
        yuntuData.forEach(row => {
            const tr = document.createElement('tr');
            row.forEach(val => {
                const td = document.createElement('td');
                td.textContent = val;
                tr.appendChild(td);
            });
            ytBody.appendChild(tr);
        });
    }

    // ========================================================
    // 8. 物流Tab切换
    // ========================================================
    document.querySelectorAll('.logistics-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.logistics-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.logistics-panel').forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            document.getElementById('panel-' + this.dataset.tab).classList.add('active');
        });
    });

    // ========================================================
    // 9. 导航高亮 + 平滑滚动
    // ========================================================
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', function() {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });

        // Navbar shadow on scroll
        const navbar = document.getElementById('navbar');
        if (scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 64,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================================
    // 10. 滚动动画 - Intersection Observer
    // ========================================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.info-card, .content-block, .chart-card, .data-table-wrapper, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

});
