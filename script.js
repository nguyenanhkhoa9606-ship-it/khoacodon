/* ============================================================
   script.js - Website Bác sĩ Thú y Nguyễn Anh Khoa
   ============================================================ */

/* ============================================================
   1. ANIMATED PIGS (Chú heo hoạt hình)
   ============================================================ */
(function initPigs() {
  const container = document.getElementById('pig-container');
  if (!container) return;

  const pigEmojis = ['🐷', '🐖', '🐽'];
  const count = 5;

  for (let i = 0; i < count; i++) {
    const pig = document.createElement('div');
    pig.className = 'pig' + (i % 2 === 0 ? ' reverse' : '');
    pig.textContent = pigEmojis[i % pigEmojis.length];

    // Random vertical position (5% - 85%)
    const topPct = 5 + Math.random() * 80;
    pig.style.top = topPct + '%';

    // Random speed (15s - 35s)
    const duration = 15 + Math.random() * 20;
    pig.style.animationDuration = duration + 's';

    // Random delay
    const delay = -Math.random() * duration;
    pig.style.animationDelay = delay + 's';

    // Random size
    const size = 1.4 + Math.random() * 1.2;
    pig.style.fontSize = size + 'rem';

    container.appendChild(pig);
  }
})();

/* ============================================================
   2. NAVBAR (Mobile menu + scroll active)
   ============================================================ */
(function initNavbar() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const navbar    = document.getElementById('navbar');

  // Toggle mobile menu
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  // Scroll-spy active link
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');

  function updateActive() {
    const scrollY = window.pageYOffset + 80;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
})();

/* ============================================================
   3. SCROLL TO TOP BUTTON
   ============================================================ */
(function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.pageYOffset > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   4. DISEASE TABS (Thư viện bệnh)
   ============================================================ */
(function initDiseaseTabs() {
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const diseaseCards = document.querySelectorAll('.disease-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.tab;

      diseaseCards.forEach(card => {
        if (filter === 'all' || card.dataset.cat === filter) {
          card.style.display = '';
          card.style.animation = 'none';
          // Trigger reflow
          void card.offsetWidth;
          card.style.animation = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

/* ============================================================
   5. TREATMENT ACCORDION
   ============================================================ */
(function initAccordion() {
  const protocols = document.querySelectorAll('.protocol-item');
  protocols.forEach(item => {
    const header = item.querySelector('.protocol-header');
    if (!header) return;
    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      protocols.forEach(p => p.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ============================================================
   6. FAQ ACCORDION
   ============================================================ */
(function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const q = item.querySelector('.faq-question');
    if (!q) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ============================================================
   7. QUICK DIAGNOSIS (Chẩn đoán nhanh)
   ============================================================ */
(function initQuickDiag() {
  const chips     = document.querySelectorAll('.chip');
  const resultBox = document.getElementById('diag-result');
  const diagBtn   = document.getElementById('diag-btn');
  const selected  = new Set();

  // Knowledge base for quick diagnosis
  const diagKnowledge = {
    'Sốt cao': {
      disease: 'Nhiễm trùng / Cúm heo / PRRS',
      advice: 'Cách ly heo, hạ sốt bằng thuốc giảm nhiệt, bổ sung điện giải. Liên hệ bác sĩ nếu sốt trên 41°C.'
    },
    'Tiêu chảy': {
      disease: 'Tiêu chảy do E.coli / Dịch tả heo / Viêm ruột',
      advice: 'Bổ sung nước và điện giải, dùng men vi sinh, kiểm tra nguồn nước và thức ăn. Cần điều trị kháng sinh theo chỉ định bác sĩ.'
    },
    'Ho khan': {
      disease: 'Viêm phổi / Bệnh PRRS / Cúm heo (H1N1)',
      advice: 'Tách heo bệnh khỏi đàn, thông thoáng chuồng trại, dùng thuốc hỗ trợ hô hấp. Cần xét nghiệm để xác định nguyên nhân.'
    },
    'Bỏ ăn': {
      disease: 'Dấu hiệu của nhiều bệnh: PRRS, FMD, Sốt heo',
      advice: 'Kiểm tra nhiệt độ cơ thể, vệ sinh máng ăn, cho ăn thức ăn mềm dễ tiêu. Theo dõi thêm 24h và liên hệ bác sĩ.'
    },
    'Lở mồm': {
      disease: 'Lở mồm long móng (FMD) - NGUY HIỂM',
      advice: '⚠️ KHẨN CẤP: Cách ly ngay, báo cơ quan thú y địa phương. Đây là bệnh truyền nhiễm nguy hiểm cần báo cáo bắt buộc!'
    },
    'Da tím': {
      disease: 'Hội chứng SMEDI / Nhiễm độc / Thiếu oxy',
      advice: 'Đây là triệu chứng nghiêm trọng! Cần gọi bác sĩ thú y NGAY. Heo có thể chết nhanh nếu không được cấp cứu kịp thời.'
    },
    'Yếu liệt': {
      disease: 'Thiếu vitamin E/Se / Viêm khớp / Sốt bại liệt',
      advice: 'Bổ sung vitamin E-Selenium, kiểm tra khớp xem có sưng đỏ không. Nếu nhiều con bị cùng lúc cần xét nghiệm đất và thức ăn.'
    },
    'Nổi mụn': {
      disease: 'Đậu heo / Viêm da / Giun ngoài da',
      advice: 'Vệ sinh da sạch sẽ, dùng thuốc sát trùng nhẹ. Kiểm tra toàn đàn, có thể cần phun thuốc sát trùng chuồng trại.'
    },
  };

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const val = chip.dataset.symptom;
      if (selected.has(val)) {
        selected.delete(val);
        chip.classList.remove('selected');
      } else {
        selected.add(val);
        chip.classList.add('selected');
      }
    });
  });

  if (diagBtn) {
    diagBtn.addEventListener('click', () => {
      if (selected.size === 0) {
        resultBox.innerHTML = '<span style="color:rgba(255,255,255,.6)">⚠️ Vui lòng chọn ít nhất một triệu chứng</span>';
        return;
      }

      let html = '<strong>🔍 Kết quả chẩn đoán sơ bộ:</strong><br><br>';
      let hasUrgent = false;

      selected.forEach(symptom => {
        const info = diagKnowledge[symptom];
        if (info) {
          html += `<strong>${symptom}:</strong> ${info.disease}<br>`;
          html += `<em style="font-size:.82rem;opacity:.85">${info.advice}</em><br><br>`;
          if (info.disease.includes('NGUY HIỂM') || info.disease.includes('KHẨN')) hasUrgent = true;
        }
      });

      if (hasUrgent) {
        html += '<strong style="color:#fca5a5">🚨 PHÁT HIỆN TRIỆU CHỨNG NGUY HIỂM - Gọi ngay: 0869 089 606</strong>';
      } else {
        html += '<strong>📞 Để chẩn đoán chính xác, hãy gọi: 0869 089 606</strong>';
      }

      resultBox.innerHTML = html;
    });
  }
})();

/* ============================================================
   8. CONTACT FORM
   ============================================================ */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Đang gửi...';
    btn.disabled = true;

    // Simulate sending (replace with real API call)
    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.style.display = 'block';
    }, 1500);
  });
})();

/* ============================================================
   9. AI CHATBOT (Rule-based, dễ tích hợp API thật)
   ============================================================ */
const ChatBot = (function () {

  /* ---- Knowledge Base (Cơ sở tri thức thú y heo) ---- */
  const KB = {
    greetings: {
      patterns: ['xin chào', 'hello', 'hi', 'chào', 'alo'],
      response: '👋 Xin chào! Tôi là trợ lý AI của Bác sĩ thú y <strong>Nguyễn Anh Khoa</strong>.\n\nTôi có thể giúp bạn:\n• Nhận biết triệu chứng bệnh heo\n• Gợi ý hướng xử lý ban đầu\n• Kết nối với bác sĩ\n\nHeo của bạn đang có triệu chứng gì? 🐷'
    },
    prrs: {
      patterns: ['prrs', 'tai xanh', 'heo tai xanh', 'bệnh tai xanh'],
      response: '🔴 <strong>Bệnh PRRS (Tai Xanh)</strong>\n\n<strong>Triệu chứng:</strong>\n• Tai chuyển màu xanh tím\n• Sốt cao 40-42°C\n• Ho, khó thở\n• Heo nái sảy thai, thai chết lưu\n• Heo con yếu, tỷ lệ chết cao\n\n<strong>Xử lý ban đầu:</strong>\n• Cách ly ngay heo bệnh\n• Dùng thuốc hạ sốt\n• Bổ sung vitamin C, điện giải\n• Vệ sinh chuồng trại\n\n⚠️ PRRS rất nguy hiểm, cần điều trị chuyên khoa. Gọi ngay: <strong>0869 089 606</strong>'
    },
    dichtaheo: {
      patterns: ['dịch tả heo', 'csf', 'heo bị dịch tả', 'classical swine fever'],
      response: '🔴 <strong>Dịch tả heo (Classical Swine Fever)</strong>\n\n<strong>Triệu chứng:</strong>\n• Sốt cao 41-42°C\n• Bỏ ăn hoàn toàn\n• Da xuất huyết đỏ (tai, bụng, chân)\n• Đi loạng choạng, co giật\n• Chết hàng loạt nếu không xử lý\n\n<strong>Cần làm ngay:</strong>\n• Cách ly nghiêm ngặt\n• Báo cơ quan thú y địa phương\n• KHÔNG tự ý dùng thuốc\n\n🚨 ĐÂY LÀ BỆNH BẮT BUỘC BÁO CÁO! Gọi: <strong>0869 089 606</strong>'
    },
    fmd: {
      patterns: ['lở mồm', 'long móng', 'lmmd', 'fmd', 'heo bị lở'],
      response: '🚨 <strong>Lở Mồm Long Móng (FMD)</strong>\n\n<strong>Triệu chứng:</strong>\n• Mụn nước ở miệng, lưỡi, chân\n• Đi khập khiễng, đau dữ dội\n• Sốt cao, bỏ ăn\n• Nước dãi chảy nhiều\n\n<strong>NGUY HIỂM - Bệnh lây lan nhanh!</strong>\n• Cách ly ngay toàn bộ đàn bệnh\n• Sát trùng chuồng trại\n• Báo cán bộ thú y ngay\n• Không vận chuyển heo\n\n📞 Gọi khẩn cấp: <strong>0869 089 606</strong>'
    },
    tieuchay: {
      patterns: ['tiêu chảy', 'ỉa chảy', 'phân lỏng', 'đi phân', 'heo ỉa'],
      response: '🟡 <strong>Tiêu chảy ở Heo</strong>\n\n<strong>Nguyên nhân thường gặp:</strong>\n• Vi khuẩn E.coli (heo con)\n• Salmonella\n• Rotavirus\n• Thay đổi thức ăn đột ngột\n\n<strong>Xử lý:</strong>\n1. Bổ sung nước và điện giải (Oresol)\n2. Dùng men vi sinh hỗ trợ\n3. Giảm lượng thức ăn 30-50%\n4. Dùng thuốc cầm tiêu chảy\n5. Kháng sinh theo chỉ định bác sĩ\n\n⏰ Nếu tiêu chảy > 2 ngày hoặc có máu, gọi: <strong>0869 089 606</strong>'
    },
    viem_phoi: {
      patterns: ['ho', 'khó thở', 'viêm phổi', 'thở nhanh', 'heo ho', 'suyễn'],
      response: '🟡 <strong>Viêm Phổi / Bệnh Hô hấp Heo</strong>\n\n<strong>Nguyên nhân:</strong>\n• Vi khuẩn Mycoplasma (Suyễn heo)\n• PRRS virus\n• APP (viêm phổi hoại tử)\n\n<strong>Triệu chứng:</strong>\n• Ho khan hoặc có đờm\n• Thở nhanh, khó thở\n• Chảy nước mũi\n• Bỏ ăn, sụt cân\n\n<strong>Xử lý ban đầu:</strong>\n• Thông thoáng chuồng trại\n• Giảm mật độ nuôi\n• Dùng thuốc hỗ trợ hô hấp\n• Kháng sinh theo chỉ định\n\n📞 Cần chẩn đoán chính xác: <strong>0869 089 606</strong>'
    },
    sot: {
      patterns: ['sốt', 'nóng', 'nhiệt độ cao', 'heo sốt', 'heo nóng'],
      response: '🌡️ <strong>Heo Bị Sốt</strong>\n\n<strong>Nhiệt độ bình thường của heo:</strong>\n• Heo trưởng thành: 38-39.5°C\n• Heo con: 39-40°C\n\n<strong>Xử lý khi heo sốt:</strong>\n1. Đo nhiệt độ để xác định mức độ\n2. Dùng thuốc hạ sốt (Analgin, Diclofenac)\n3. Tăng cường thông gió, chống nóng\n4. Bổ sung điện giải và vitamin C\n5. Tìm nguyên nhân gây sốt\n\n⚠️ Sốt > 41°C là nguy hiểm!\nGọi ngay: <strong>0869 089 606</strong>'
    },
    giunsán: {
      patterns: ['giun', 'sán', 'ký sinh trùng', 'phân có giun', 'ngứa', 'ghẻ'],
      response: '🟢 <strong>Ký Sinh Trùng ở Heo</strong>\n\n<strong>Loại thường gặp:</strong>\n• Giun đũa (Ascaris suum)\n• Giun tròn\n• Ghẻ Sarcoptes\n• Ve, rận, bọ chét\n\n<strong>Dấu hiệu nhận biết:</strong>\n• Heo gầy, chậm lớn\n• Phân có giun hoặc đốt sán\n• Da ngứa, có vẩy, rụng lông\n• Ho khan nhẹ (giun di chuyển qua phổi)\n\n<strong>Điều trị:</strong>\n• Tẩy giun: Ivermectin, Albendazole\n• Trị ghẻ: Ivermectin tiêm hoặc nhỏ gáy\n• Vệ sinh chuồng trại định kỳ\n\n📞 Liên hệ tư vấn: <strong>0869 089 606</strong>'
    },
    vang_da: {
      patterns: ['vàng da', 'da vàng', 'vàng mắt', 'thiếu máu'],
      response: '🟡 <strong>Heo Vàng Da / Thiếu Máu</strong>\n\n<strong>Nguyên nhân:</strong>\n• Thiếu sắt (heo con thường gặp)\n• Bệnh gan\n• Ký sinh trùng máu\n• Ngộ độc aflatoxin\n\n<strong>Xử lý:</strong>\n• Bổ sung sắt (tiêm iron dextran cho heo con)\n• Bổ sung B12, acid folic\n• Kiểm tra thức ăn (tránh mốc)\n• Điều trị nguyên nhân cơ bản\n\n💊 Cần xét nghiệm máu để chẩn đoán chính xác.\nGọi: <strong>0869 089 606</strong>'
    },
    vacxin: {
      patterns: ['vaccine', 'vacxin', 'vắc xin', 'tiêm phòng', 'phòng bệnh'],
      response: '💉 <strong>Lịch Tiêm Phòng Heo</strong>\n\n<strong>Heo con (0-60 ngày):</strong>\n• 3 ngày: Tiêm sắt\n• 7 ngày: Vacxin Mycoplasma\n• 21 ngày: Vacxin Circovirus\n• 28 ngày: Vacxin PRRS\n• 35 ngày: Vacxin FMD lần 1\n\n<strong>Heo nái:</strong>\n• Trước đẻ 4 tuần: Vacxin E.coli\n• 6 tháng/lần: FMD, Dịch tả\n• Hàng năm: PRRS booster\n\n📅 Để lập lịch tiêm phòng phù hợp với trại của bạn, gọi: <strong>0869 089 606</strong>'
    },
    thucAn: {
      patterns: ['thức ăn', 'dinh dưỡng', 'khẩu phần', 'cho ăn', 'cám', 'heo không lớn'],
      response: '🌾 <strong>Dinh Dưỡng & Thức Ăn cho Heo</strong>\n\n<strong>Nhu cầu dinh dưỡng theo giai đoạn:</strong>\n• Heo con (7-25kg): Protein 20-22%\n• Heo thịt (25-60kg): Protein 16-18%\n• Heo thịt (60-100kg): Protein 14-15%\n• Heo nái chửa: Protein 13-14%\n• Heo nái nuôi con: Protein 16-18%\n\n<strong>Lưu ý:</strong>\n• Cung cấp đủ nước sạch\n• Không thay đổi thức ăn đột ngột\n• Kiểm tra mốc trong cám\n• Bổ sung vitamin, khoáng theo mùa\n\n📞 Tư vấn khẩu phần chuẩn: <strong>0869 089 606</strong>'
    },
    contact: {
      patterns: ['liên hệ', 'gọi', 'số điện thoại', 'địa chỉ', 'bác sĩ', 'tư vấn', 'giá'],
      response: '📞 <strong>Thông tin liên hệ Bác sĩ Nguyễn Anh Khoa</strong>\n\n📱 Điện thoại: <strong>0869 089 606</strong>\n⏰ Giờ làm việc: 7:00 - 20:00 (Kể cả T7, CN)\n🚨 Khẩn cấp: 24/7\n\n<strong>Dịch vụ:</strong>\n• Tư vấn qua điện thoại/Zalo\n• Khám và điều trị tại trại\n• Lập phác đồ phòng bệnh\n• Hỗ trợ xét nghiệm\n\n👆 Nhấn nút <strong>"Gọi ngay"</strong> để kết nối ngay với bác sĩ!'
    },
    default: {
      response: '🤔 Xin lỗi, tôi chưa có thông tin về vấn đề này.\n\nBạn có thể:\n• Mô tả cụ thể hơn triệu chứng của heo\n• Gọi trực tiếp cho bác sĩ: <strong>0869 089 606</strong>\n• Sử dụng công cụ <strong>"Chẩn đoán nhanh"</strong> trên website\n\nBác sĩ Nguyễn Anh Khoa luôn sẵn sàng hỗ trợ bạn! 🐷'
    }
  };

  /* ---- Match intent from user message ---- */
  function matchIntent(text) {
    const lower = text.toLowerCase();
    for (const [key, item] of Object.entries(KB)) {
      if (key === 'default') continue;
      if (item.patterns && item.patterns.some(p => lower.includes(p))) {
        return item.response;
      }
    }
    return KB.default.response;
  }

  /* ---- Format time ---- */
  function getTime() {
    const now = new Date();
    return now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
  }

  /* ---- Render a message bubble ---- */
  function appendMessage(text, type) {
    const messages = document.getElementById('chat-messages');
    if (!messages) return;

    const wrap = document.createElement('div');
    wrap.className = `chat-msg ${type}`;

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = text.replace(/\n/g, '<br>');

    const time = document.createElement('div');
    time.className = 'msg-time';
    time.textContent = getTime();

    wrap.appendChild(bubble);
    wrap.appendChild(time);
    messages.appendChild(wrap);
    messages.scrollTop = messages.scrollHeight;
  }

  /* ---- Show typing indicator ---- */
  function showTyping() {
    const messages = document.getElementById('chat-messages');
    const typing = document.createElement('div');
    typing.className = 'chat-msg bot typing-indicator';
    typing.id = 'typing';
    typing.innerHTML = '<div class="msg-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
    messages.appendChild(typing);
    messages.scrollTop = messages.scrollHeight;
  }

  /* ---- Remove typing indicator ---- */
  function hideTyping() {
    const t = document.getElementById('typing');
    if (t) t.remove();
  }

  /* ---- Handle user message ---- */
  function handleUserMessage(text) {
    if (!text.trim()) return;
    appendMessage(text, 'user');

    // Clear quick replies
    const qr = document.getElementById('quick-replies');
    if (qr) qr.innerHTML = '';

    // Show typing animation
    showTyping();

    // Simulate AI processing delay
    const delay = 800 + Math.random() * 700;
    setTimeout(() => {
      hideTyping();
      const response = matchIntent(text);
      appendMessage(response, 'bot');

      // Show follow-up quick replies
      if (qr) {
        const followUps = ['Bệnh khác', 'Tiêm phòng', 'Dinh dưỡng', 'Gọi bác sĩ'];
        followUps.forEach(label => {
          const btn = document.createElement('button');
          btn.className = 'quick-reply';
          btn.textContent = label;
          btn.addEventListener('click', () => handleUserMessage(label));
          qr.appendChild(btn);
        });
      }
    }, delay);
  }

  /* ---- Public init ---- */
  function init() {
    const toggleBtn = document.getElementById('chatbot-toggle');
    const window_   = document.getElementById('chatbot-window');
    const closeBtn  = document.getElementById('chat-close');
    const input     = document.getElementById('chat-input');
    const sendBtn   = document.getElementById('chat-send');
    const qr        = document.getElementById('quick-replies');

    if (!toggleBtn || !window_) return;

    // Toggle chat window
    toggleBtn.addEventListener('click', () => {
      window_.classList.toggle('open');
      toggleBtn.textContent = window_.classList.contains('open') ? '✕' : '🐷';
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        window_.classList.remove('open');
        toggleBtn.textContent = '🐷';
      });
    }

    // Send message
    if (sendBtn && input) {
      sendBtn.addEventListener('click', () => {
        handleUserMessage(input.value);
        input.value = '';
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          handleUserMessage(input.value);
          input.value = '';
        }
      });
    }

    // Quick reply initial buttons
    if (qr) {
      const initialQR = [
        'Heo bị sốt cao', 'Heo tiêu chảy', 'Heo ho khó thở',
        'Bệnh tai xanh', 'Lở mồm long móng', 'Lịch tiêm phòng'
      ];
      initialQR.forEach(label => {
        const btn = document.createElement('button');
        btn.className = 'quick-reply';
        btn.textContent = label;
        btn.addEventListener('click', () => {
          handleUserMessage(label);
          input.focus();
        });
        qr.appendChild(btn);
      });
    }

    // Welcome message after short delay
    setTimeout(() => {
      appendMessage(KB.greetings.response, 'bot');
    }, 600);
  }

  return { init };
})();

/* ============================================================
   10. SMOOTH REVEAL ANIMATION (Intersection Observer)
   ============================================================ */
(function initReveal() {
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(30px); transition: opacity .6s ease, transform .6s ease; }
    .reveal.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const elements = document.querySelectorAll(
    '.disease-card, .service-card, .blog-card, .case-card, .protocol-item, .faq-item, .contact-item'
  );

  elements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 4) * 0.08 + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
})();

/* ============================================================
   11. COUNTERS ANIMATION (Hero stats)
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('.num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      let current  = 0;
      const step   = Math.ceil(target / 60);

      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current + suffix;
        if (current >= target) clearInterval(timer);
      }, 25);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ============================================================
   INIT ALL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  ChatBot.init();
});
