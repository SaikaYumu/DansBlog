// 在原网站 https://danarnoux.com/ 的浏览器控制台运行此脚本
// 它会提取所有计算后的样式

(function() {
    const results = {
        colors: {},
        typography: {},
        spacing: {},
        animations: {},
        elements: []
    };

    // 1. 提取 CSS 变量
    const root = document.documentElement;
    const rootStyles = getComputedStyle(root);
    const cssVars = Array.from(document.styleSheets)
        .flatMap(sheet => {
            try {
                return Array.from(sheet.cssRules);
            } catch (e) {
                return [];
            }
        })
        .filter(rule => rule.selectorText === ':root')
        .flatMap(rule => Array.from(rule.style))
        .filter(prop => prop.startsWith('--'));

    cssVars.forEach(prop => {
        results.colors[prop] = rootStyles.getPropertyValue(prop).trim();
    });

    // 2. 提取关键元素的样式
    const selectors = [
        '.title-text',
        '.intro-description',
        '.post-card',
        '.terminal-quote',
        '.parthenon-grp',
        '.hero-section',
        '.brand-wordmark',
        '.icon-button',
        'body',
        'h1', 'h2', 'h3', 'p'
    ];

    selectors.forEach(selector => {
        const el = document.querySelector(selector);
        if (!el) return;

        const styles = getComputedStyle(el);
        results.elements.push({
            selector,
            fontFamily: styles.fontFamily,
            fontSize: styles.fontSize,
            fontWeight: styles.fontWeight,
            lineHeight: styles.lineHeight,
            letterSpacing: styles.letterSpacing,
            color: styles.color,
            backgroundColor: styles.backgroundColor,
            padding: styles.padding,
            margin: styles.margin,
            borderRadius: styles.borderRadius,
            boxShadow: styles.boxShadow,
            transform: styles.transform,
            transition: styles.transition,
            animation: styles.animation
        });
    });

    // 3. 提取动画定义
    const animations = Array.from(document.styleSheets)
        .flatMap(sheet => {
            try {
                return Array.from(sheet.cssRules);
            } catch (e) {
                return [];
            }
        })
        .filter(rule => rule.type === CSSRule.KEYFRAMES_RULE)
        .map(rule => ({
            name: rule.name,
            cssText: rule.cssText
        }));

    results.animations = animations;

    // 输出结果
    console.log('=== 提取的样式 ===');
    console.log(JSON.stringify(results, null, 2));

    // 复制到剪贴板
    copy(JSON.stringify(results, null, 2));
    console.log('✅ 已复制到剪贴板！');
})();
