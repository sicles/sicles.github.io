document.addEventListener('DOMContentLoaded', () => {
    const targets = document.querySelectorAll('.idle-dim');

    // Stop when not focussed.
    const observer = new IntersectionObserver((entries) =>
    {
        entries.forEach(({ target, isIntersecting }) =>
        {
            target.classList.toggle('is-active', isIntersecting);

            // Pause/play videos inside (or on) the element
            const videos = target.matches('video') ? [target] : target.querySelectorAll('video');
            videos.forEach(v => isIntersecting ? v.play().catch(() => {}) : v.pause());
        });
    }, { threshold: 0.5 });

    targets.forEach(target =>
        {
            observer.observe(target);
            target.addEventListener('click', () => target.classList.toggle('is-active'))
        }
    )
});