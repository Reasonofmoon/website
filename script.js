(function () {
  'use strict';

  // 1. 상단 뷰 전환 (학부모·학생 안내 <-> 브랜드 표준 · Pomelli 프로필)
  const viewTabs = document.querySelectorAll('.view-tab[data-view-target]');
  const viewContainers = document.querySelectorAll('.view-container');
  const parentSubnav = document.getElementById('parent-subnav');

  function switchView(targetId) {
    viewTabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-view-target') === targetId;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    viewContainers.forEach((container) => {
      if (container.id === targetId) {
        container.classList.add('is-visible');
      } else {
        container.classList.remove('is-visible');
      }
    });

    if (parentSubnav) {
      parentSubnav.style.display = targetId === 'view-parent' ? 'block' : 'none';
    }
  }

  viewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-view-target');
      if (targetId) {
        switchView(targetId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  // 헤더 CTA 클릭 시 학부모 안내 뷰로 전환 후 연락처 섹션으로 이동
  const headerCtaBtn = document.getElementById('header-cta-btn');
  if (headerCtaBtn) {
    headerCtaBtn.addEventListener('click', () => {
      switchView('view-parent');
    });
  }

  const logoHomeLink = document.getElementById('logo-home-link');
  if (logoHomeLink) {
    logoHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('view-parent');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. 대상별 핵심 메시지 탭 (초등 / 중등 / 고등 / 학생 본인)
  const audienceBtns = document.querySelectorAll('.audience-tab-btn[data-audience]');
  const audiencePanels = {
    elem: document.getElementById('audience-elem'),
    mid: document.getElementById('audience-mid'),
    high: document.getElementById('audience-high'),
    student: document.getElementById('audience-student'),
  };

  audienceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-audience');
      audienceBtns.forEach((b) => {
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      Object.keys(audiencePanels).forEach((panelKey) => {
        const panel = audiencePanels[panelKey];
        if (!panel) return;
        if (panelKey === key) {
          panel.classList.add('is-active');
        } else {
          panel.classList.remove('is-active');
        }
      });
    });
  });

  // 3. 클립보드 복사 기능 (Pomelli 입력용 문구 및 전화번호 복사)
  async function copyTextToClipboard(text, triggerBtn) {
    if (!text) return;
    const originalLabel = triggerBtn.textContent;
    try {
      await navigator.clipboard.writeText(text.trim());
      triggerBtn.textContent = '복사 완료';
    } catch (_err) {
      const textarea = document.createElement('textarea');
      textarea.value = text.trim();
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      triggerBtn.textContent = '복사 완료';
    }
    setTimeout(() => {
      triggerBtn.textContent = originalLabel;
    }, 1800);
  }

  document.querySelectorAll('.copy-btn[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy-target');
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        copyTextToClipboard(targetEl.textContent || '', btn);
      }
    });
  });

  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      const phone = copyPhoneBtn.getAttribute('data-copy-text') || '010-3368-7873';
      copyTextToClipboard(phone, copyPhoneBtn);
    });
  }
})();
