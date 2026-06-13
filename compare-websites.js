const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function compareWebsites() {
    console.log('🚀 启动网站对比...\n');

    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }
    });

    // 创建截图目录
    const screenshotDir = path.join(__dirname, 'screenshots');
    if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir);
    }

    // 定义要对比的页面
    const pages = [
        { name: 'home', original: 'https://danarnoux.com/', replica: 'http://localhost:4321/' },
        { name: 'about', original: 'https://danarnoux.com/about', replica: 'http://localhost:4321/about' }
    ];

    // 定义要截图的关键区域
    const regions = [
        { name: 'hero', selector: '.hero-section' },
        { name: 'header', selector: '.site-header' },
        { name: 'intro', selector: '.intro-section' },
        { name: 'terminal', selector: '.terminal-quote' },
        { name: 'posts', selector: '.posts-section' }
    ];

    const results = {
        differences: [],
        extractedStyles: {}
    };

    for (const pageInfo of pages) {
        console.log(`\n📄 对比页面: ${pageInfo.name}`);
        console.log(`   原网站: ${pageInfo.original}`);
        console.log(`   复刻版: ${pageInfo.replica}`);

        // 截取原网站
        const originalPage = await context.newPage();
        try {
            await originalPage.goto(pageInfo.original, { waitUntil: 'networkidle' });
            await originalPage.waitForTimeout(2000); // 等待动画完成

            // 全页截图
            await originalPage.screenshot({
                path: path.join(screenshotDir, `original-${pageInfo.name}-full.png`),
                fullPage: true
            });

            // 提取 CSS 变量和关键样式
            const styles = await originalPage.evaluate(() => {
                const root = document.documentElement;
                const rootStyles = getComputedStyle(root);
                const cssVars = {};

                // 提取所有 CSS 变量
                for (let i = 0; i < rootStyles.length; i++) {
                    const prop = rootStyles[i];
                    if (prop.startsWith('--')) {
                        cssVars[prop] = rootStyles.getPropertyValue(prop).trim();
                    }
                }

                // 提取关键元素样式
                const elements = {};
                const selectors = [
                    'body',
                    '.title-text',
                    '.intro-description',
                    '.post-card',
                    '.terminal-quote',
                    '.hero-section'
                ];

                selectors.forEach(selector => {
                    const el = document.querySelector(selector);
                    if (el) {
                        const s = getComputedStyle(el);
                        elements[selector] = {
                            fontSize: s.fontSize,
                            fontWeight: s.fontWeight,
                            fontFamily: s.fontFamily,
                            lineHeight: s.lineHeight,
                            letterSpacing: s.letterSpacing,
                            color: s.color,
                            backgroundColor: s.backgroundColor,
                            padding: s.padding,
                            margin: s.margin
                        };
                    }
                });

                return { cssVars, elements };
            });

            results.extractedStyles[pageInfo.name] = styles;
            console.log(`   ✅ 提取了 ${Object.keys(styles.cssVars).length} 个 CSS 变量`);

            // 区域截图
            for (const region of regions) {
                try {
                    const element = await originalPage.$(region.selector);
                    if (element) {
                        await element.screenshot({
                            path: path.join(screenshotDir, `original-${pageInfo.name}-${region.name}.png`)
                        });
                    }
                } catch (e) {
                    console.log(`   ⚠️  未找到区域: ${region.name}`);
                }
            }
        } catch (error) {
            console.error(`   ❌ 原网站加载失败: ${error.message}`);
        } finally {
            await originalPage.close();
        }

        // 截取复刻网站
        const replicaPage = await context.newPage();
        try {
            await replicaPage.goto(pageInfo.replica, { waitUntil: 'networkidle' });
            await replicaPage.waitForTimeout(2000);

            await replicaPage.screenshot({
                path: path.join(screenshotDir, `replica-${pageInfo.name}-full.png`),
                fullPage: true
            });

            // 区域截图
            for (const region of regions) {
                try {
                    const element = await replicaPage.$(region.selector);
                    if (element) {
                        await element.screenshot({
                            path: path.join(screenshotDir, `replica-${pageInfo.name}-${region.name}.png`)
                        });
                    }
                } catch (e) {
                    // 忽略
                }
            }

            console.log(`   ✅ 完成截图`);
        } catch (error) {
            console.error(`   ❌ 复刻网站加载失败: ${error.message}`);
            console.log(`   💡 请确保本地服务器运行在 http://localhost:4321`);
        } finally {
            await replicaPage.close();
        }
    }

    await browser.close();

    // 保存提取的样式
    fs.writeFileSync(
        path.join(__dirname, 'extracted-styles.json'),
        JSON.stringify(results.extractedStyles, null, 2)
    );

    console.log('\n✅ 对比完成！');
    console.log(`\n📁 结果保存在: ${screenshotDir}`);
    console.log(`📄 样式数据: extracted-styles.json`);
    console.log('\n🔍 现在你可以：');
    console.log('   1. 查看截图对比差异');
    console.log('   2. 查看 extracted-styles.json 获取精确的 CSS 值');
}

// 运行
compareWebsites().catch(console.error);
