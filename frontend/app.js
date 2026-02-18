// ============================================================
// APP.JS - Main application logic
// ============================================================

function apiUrl(endpoint) {
  const base = CONFIG.API_BASE_URL;
  if (!base || base === 'YOUR_API_GATEWAY_URL_HERE') {
    showStatus('api-status', '⚠️ API not configured. Update config.js with your API Gateway URL.', 'error');
    throw new Error('API not configured');
  }
  return base + CONFIG.ENDPOINTS[endpoint];
}

function showStatus(elementId, message, type = 'success') {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.className = `status-msg ${type}`;
  el.innerHTML = message;
  el.style.display = 'block';
}

function setLoading(buttonId, loading) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = loading ? 'Loading...' : btn.dataset.label;
}

// Store original button labels
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('button[id]').forEach(btn => {
    btn.dataset.label = btn.textContent;
  });
  checkApiStatus();
});

// ── Health Check ──────────────────────────────────────────
async function checkApiStatus() {
  try {
    const res = await fetch(apiUrl('health'));
    const data = await res.json();
    showStatus('api-status', `✅ API Online | ${data.timestamp}`, 'success');
  } catch (e) {
    if (!e.message.includes('not configured')) {
      showStatus('api-status', '❌ API Offline or unreachable', 'error');
    }
  }
}

// ── Register User ─────────────────────────────────────────
async function registerUser() {
  const name  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim();

  if (!name || !email) {
    showStatus('reg-status', '⚠️ Name and Email are required.', 'error');
    return;
  }

  setLoading('reg-btn', true);
  try {
    const res = await fetch(apiUrl('register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone })
    });
    const data = await res.json();
    if (res.ok) {
      showStatus('reg-status', `✅ ${data.message}<br><strong>User ID:</strong> ${data.userId}`, 'success');
      document.getElementById('reg-name').value = '';
      document.getElementById('reg-email').value = '';
      document.getElementById('reg-phone').value = '';
    } else {
      showStatus('reg-status', `❌ ${data.error}`, 'error');
    }
  } catch (e) {
    if (!e.message.includes('not configured'))
      showStatus('reg-status', `❌ Request failed: ${e.message}`, 'error');
  } finally {
    setLoading('reg-btn', false);
  }
}

// ── Process Data ──────────────────────────────────────────
async function processData() {
  const text      = document.getElementById('proc-text').value.trim();
  const operation = document.getElementById('proc-op').value;

  if (!text) {
    showStatus('proc-status', '⚠️ Please enter some text.', 'error');
    return;
  }

  setLoading('proc-btn', true);
  try {
    const res = await fetch(apiUrl('process'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, operation })
    });
    const data = await res.json();
    if (res.ok) {
      const d = data.data;
      let html = `✅ <strong>${d.operation}</strong><br>`;
      if (d.result !== undefined) {
        html += `<strong>Result:</strong> ${d.result}`;
      } else {
        html += `Words: ${d.wordCount} | Chars: ${d.charCount} | No-Space Chars: ${d.charNoSpaces} | Sentences: ${d.sentenceCount}`;
      }
      showStatus('proc-status', html, 'success');
    } else {
      showStatus('proc-status', `❌ ${data.error}`, 'error');
    }
  } catch (e) {
    if (!e.message.includes('not configured'))
      showStatus('proc-status', `❌ Request failed: ${e.message}`, 'error');
  } finally {
    setLoading('proc-btn', false);
  }
}

// ── Calculator ────────────────────────────────────────────
async function calculate() {
  const num1      = document.getElementById('calc-num1').value;
  const num2      = document.getElementById('calc-num2').value;
  const operation = document.getElementById('calc-op').value;

  if (num1 === '' || num2 === '') {
    showStatus('calc-status', '⚠️ Please enter both numbers.', 'error');
    return;
  }

  setLoading('calc-btn', true);
  try {
    const res = await fetch(apiUrl('calculate'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ num1: parseFloat(num1), num2: parseFloat(num2), operation })
    });
    const data = await res.json();
    if (res.ok) {
      showStatus('calc-status', `✅ <strong>${data.expression}</strong>`, 'success');
    } else {
      showStatus('calc-status', `❌ ${data.error}`, 'error');
    }
  } catch (e) {
    if (!e.message.includes('not configured'))
      showStatus('calc-status', `❌ Request failed: ${e.message}`, 'error');
  } finally {
    setLoading('calc-btn', false);
  }
}

// ── Get Users ─────────────────────────────────────────────
async function getUsers() {
  setLoading('users-btn', true);
  try {
    const res  = await fetch(apiUrl('users'));
    const data = await res.json();
    if (res.ok) {
      const tbody = document.getElementById('users-table-body');
      const table = document.getElementById('users-table');
      if (data.users.length === 0) {
        showStatus('users-status', '📭 No users registered yet.', 'success');
        table.style.display = 'none';
        return;
      }
      tbody.innerHTML = data.users.map(u => `
        <tr>
          <td>${u.userId}</td>
          <td>${u.name}</td>
          <td>${u.email}</td>
          <td>${u.phone || '-'}</td>
          <td>${u.timestamp ? u.timestamp.split('T')[0] : '-'}</td>
        </tr>`).join('');
      table.style.display = 'table';
      showStatus('users-status', `✅ ${data.count} user(s) found`, 'success');
    } else {
      showStatus('users-status', `❌ ${data.error}`, 'error');
    }
  } catch (e) {
    if (!e.message.includes('not configured'))
      showStatus('users-status', `❌ Request failed: ${e.message}`, 'error');
  } finally {
    setLoading('users-btn', false);
  }
}

// ── System Info ───────────────────────────────────────────
async function getSystemInfo() {
  setLoading('info-btn', true);
  try {
    const res  = await fetch(apiUrl('info'));
    const data = await res.json();
    if (res.ok) {
      const i = data.info;
      const html = `
        ✅ <strong>Lambda Environment</strong><br>
        <strong>Function:</strong> ${i.functionName} (v${i.functionVersion})<br>
        <strong>Memory:</strong> ${i.memoryLimit} MB | <strong>Remaining:</strong> ${i.remainingTime} ms<br>
        <strong>Region:</strong> ${i.region} | <strong>Runtime:</strong> Python ${i.runtime}<br>
        <strong>Request ID:</strong> ${i.requestId}`;
      showStatus('info-status', html, 'success');
    } else {
      showStatus('info-status', `❌ ${data.error}`, 'error');
    }
  } catch (e) {
    if (!e.message.includes('not configured'))
      showStatus('info-status', `❌ Request failed: ${e.message}`, 'error');
  } finally {
    setLoading('info-btn', false);
  }
}
