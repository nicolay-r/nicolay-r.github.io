function pageTailHeight() {
    return parseFloat(getComputedStyle(document.body, '::after').height) || 0;
}

function expandPageTail() {
    document.documentElement.style.setProperty('--page-tail', '100vh');
}

function setPageTail(maxScroll) {
    const scrolling = document.scrollingElement || document.documentElement;
    const tail = pageTailHeight();
    const contentHeight = scrolling.scrollHeight - tail;
    const naturalMax = contentHeight - window.innerHeight;
    const limit = Math.max(0, maxScroll);
    if (naturalMax >= limit) {
        if (tail > 0) {
            document.documentElement.style.setProperty('--page-tail', '0px');
        }
        return;
    }
    const needed = Math.max(0, Math.ceil(limit + window.innerHeight - contentHeight));
    if (Math.abs(needed - tail) > 1) {
        document.documentElement.style.setProperty('--page-tail', needed + 'px');
    }
}

function watchPageTail() {
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (y < lastScrollY && pageTailHeight() > 0) {
            setPageTail(y);
        }
        lastScrollY = y;
    }, { passive: true });
}
