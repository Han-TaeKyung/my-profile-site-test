// 프로필 웹사이트 메인 스크립트

document.addEventListener('DOMContentLoaded', () => {
    // 스크롤 다운 버튼
    initScrollDown();

    // 스킬 바 애니메이션
    initSkillBars();

    // 스크롤 시 요소 등장 효과
    initScrollReveal();
});

/**
 * 스크롤 다운 버튼 초기화
 */
function initScrollDown() {
    const scrollDownBtn = document.getElementById('scrollDown');

    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', () => {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

/**
 * 스킬 바 애니메이션 초기화
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    const skillsSection = document.getElementById('skills');

    if (!skillsSection || skillBars.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(skillsSection);
}

/**
 * 스킬 바 애니메이션 실행
 */
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');

    skillBars.forEach((bar, index) => {
        const width = bar.dataset.width || 0;

        setTimeout(() => {
            bar.style.width = `${width}%`;
        }, index * 150);
    });
}

/**
 * 스크롤 시 요소 등장 효과 초기화
 */
function initScrollReveal() {
    const sections = document.querySelectorAll('section');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // 섹션 내 자식 요소들 순차적 등장
                const children = entry.target.querySelectorAll('h2, p, .skill-card, a');
                children.forEach((child, index) => {
                    child.style.opacity = '0';
                    child.style.transform = 'translateY(20px)';
                    child.style.transition = `all 0.5s ease ${index * 0.1}s`;

                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, 100);
                });
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        revealObserver.observe(section);
    });
}

/**
 * 부드러운 스크롤 네비게이션
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
