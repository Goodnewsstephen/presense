// Presence — shared UI interactions (no framework, progressive enhancement)

document.addEventListener('DOMContentLoaded', () => {

  // Mobile nav toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const pubLinks = document.querySelector('.pub-links');
  if (menuBtn && pubLinks) {
    menuBtn.addEventListener('click', () => {
      const open = pubLinks.style.display === 'flex';
      pubLinks.style.display = open ? 'none' : 'flex';
      pubLinks.style.cssText += open ? '' : 'flex-direction:column; position:absolute; top:64px; left:0; right:0; background:var(--paper); padding:20px 24px; border-bottom:1px solid var(--line);';
    });
  }

  // Generic tab groups: [data-tabs] wraps [data-tab] buttons controlling [data-panel]
  document.querySelectorAll('[data-tabs]').forEach(group => {
    const buttons = group.querySelectorAll('[data-tab]');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-tab');
        const panelGroup = document.querySelector(group.getAttribute('data-tabs'));
        if (panelGroup) {
          panelGroup.querySelectorAll('[data-panel]').forEach(p => {
            p.classList.toggle('active', p.getAttribute('data-panel') === target);
          });
        }
      });
    });
  });

  // Toggle switches
  document.querySelectorAll('.toggle').forEach(t => {
    t.addEventListener('click', () => t.classList.toggle('on'));
  });

  // Auth: login / sign up field swap
  const authTabs = document.querySelectorAll('.auth-tab');
  if (authTabs.length) {
    authTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const mode = tab.getAttribute('data-mode');
        document.querySelectorAll('.auth-form').forEach(f => {
          f.style.display = f.getAttribute('data-mode') === mode ? 'block' : 'none';
        });
      });
    });
  }

  // Contact form — fake submit
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('form-msg').style.display = 'block';
      contactForm.reset();
    });
  }

  // Settings danger zone confirm
  const deleteBtn = document.getElementById('delete-account-btn');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', () => {
      const confirmBox = document.getElementById('delete-confirm');
      if (confirmBox) confirmBox.style.display = 'flex';
    });
  }

  // Disconnect account confirm
  document.querySelectorAll('.disconnect-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const note = btn.closest('.account-row').querySelector('.disconnect-note');
      if (note) note.style.display = note.style.display === 'block' ? 'none' : 'block';
    });
  });

  // Idea sort (cosmetic — reorders by data-impact)
  const sortSelect = document.getElementById('idea-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const list = document.getElementById('idea-list');
      const items = Array.from(list.children);
      const weight = { High: 3, Medium: 2, Low: 1 };
      const key = sortSelect.value === 'effort' ? 'effort' : 'impact';
      items.sort((a, b) => {
        const va = weight[a.getAttribute('data-' + key)] || 0;
        const vb = weight[b.getAttribute('data-' + key)] || 0;
        return key === 'effort' ? va - vb : vb - va;
      });
      items.forEach(i => list.appendChild(i));
    });
  }

  // OAuth callback simulated states (success by default; add ?fail=1 to test failure)
  const callbackState = document.getElementById('callback-state');
  if (callbackState) {
    const failed = new URLSearchParams(window.location.search).get('fail') === '1';
    setTimeout(() => {
      if (failed) {
        callbackState.innerHTML = `
          <div class="icon-wrap" style="background:#FBEAE3;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#B04A32" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </div>
          <h1 style="font-size:22px;">That connection didn't go through.</h1>
          <p style="color:var(--ink-soft); margin-top:10px;">Nothing was saved.</p>
          <a href="onboarding-connect.html" class="btn btn-primary" style="margin-top:24px;">Try Again</a>`;
      } else {
        callbackState.innerHTML = `
          <div class="icon-wrap" style="background:#EAF3DD;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7FA82A" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h1 style="font-size:22px;">You're connected.</h1>
          <p style="color:var(--ink-soft); margin-top:10px;">Running your first audit now →</p>`;
        setTimeout(() => { window.location.href = 'dashboard.html'; }, 1400);
      }
    }, 1600);
  }
});
