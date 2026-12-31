const openBtn = document.getElementById('openBtn'), letter = document.getElementById('letter');
    openBtn.addEventListener('click', () => {
      const isOpen = letter.classList.toggle('open');
      openBtn.textContent = isOpen ? 'Tutup suratnya ♡' : 'Buka suratnya 💌';
      if (isOpen) { letter.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); sprinkleHearts(14); }
    });
    document.querySelectorAll('.photo-slot input').forEach(input => {
      input.addEventListener('change', event => {
        const file = event.target.files && event.target.files[0]; if (!file) return;
        if (!file.type.startsWith('image/')) return;
        const slot = input.closest('.photo-slot'), img = slot.querySelector('img');
        if (img.dataset.url) URL.revokeObjectURL(img.dataset.url);
        const url = URL.createObjectURL(file); img.src = url; img.dataset.url = url;
        slot.classList.add('has-photo');
        slot.querySelector('.placeholder').style.display = 'none';
        slot.querySelector('.slot-label').style.display = 'none';
      });
    });
    function sprinkleHearts(count) {
      for (let i = 0; i < count; i++) {
        const el = document.createElement('span'); el.className = 'heart-pop'; el.textContent = ['♡', '💗', '♥', '✨'][i % 4];
        el.style.cssText = `position:fixed;z-index:4;pointer-events:none;left:${10 + Math.random() * 80}vw;top:${35 + Math.random() * 45}vh;font-size:${16 + Math.random() * 14}px;animation:heartBurst 1.7s ease-out ${Math.random() * .4}s forwards`;
        document.body.appendChild(el); setTimeout(() => el.remove(), 2300);
      }
    }
    const burstStyle = document.createElement('style'); burstStyle.textContent = '@keyframes heartBurst{0%{opacity:0;transform:translateY(10px) scale(.5)}20%{opacity:1}100%{opacity:0;transform:translateY(-100px) rotate(20deg) scale(1.25)}}'; document.head.appendChild(burstStyle);
    const toast = document.getElementById('toast');
    document.getElementById('heartBtn').addEventListener('click', () => {
      toast.classList.add('show'); sprinkleHearts(18); setTimeout(() => toast.classList.remove('show'), 2200);
    });
