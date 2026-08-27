import './index.css'
import { useEffect } from 'react';
import './App.css';

function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.innerHTML = `
    (function() {
      'use strict';
      window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const bar = document.getElementById('scrollProgress');
        if (bar) bar.style.width = (winScroll / height * 100) + '%';
      });
      const navbar = document.getElementById('navbar');
      window.addEventListener('scroll', function() {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
      });
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.nav-link');
      window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
          if (window.scrollY >= section.offsetTop - 120) {
            current = section.getAttribute('id');
          }
        });
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
      });
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));
      window.showToast = function(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast ' + type;
        const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
        const color = type === 'success' ? '#3d7a52' : type === 'error' ? '#dc2626' : '#ea580c';
        toast.innerHTML = '<strong style="color:' + color + '">' + icon + '</strong> ' + message;
        container.appendChild(toast);
        setTimeout(() => {
          toast.classList.add('fade-out');
          setTimeout(() => toast.remove(), 400);
        }, 3000);
      };
      window.openModal = function(id) {
        const el = document.getElementById(id);
        if (el) { el.classList.add('active'); document.body.style.overflow = 'hidden'; }
      };
      window.closeModal = function(id) {
        const el = document.getElementById(id);
        if (el) { el.classList.remove('active'); document.body.style.overflow = ''; }
      };
      window.closeModalOutside = function(e, id) {
        if (e.target.classList.contains('modal')) closeModal(id);
      };
      window.switchMenuModal = function(from, to) {
        closeModal(from);
        setTimeout(() => openModal(to), 200);
      };
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
          document.querySelectorAll('.modal.active').forEach(m => m.classList.remove('active'));
          closeLightbox();
          document.body.style.overflow = '';
        }
      });
      let currentLightboxIndex = 0;
      const galleryImages = [];
      document.querySelectorAll('.gallery-item img').forEach((img, i) => {
        galleryImages.push(img.src);
      });
      window.openLightbox = function(index) {
        currentLightboxIndex = index;
        const img = document.getElementById('lightboxImg');
        const lb = document.getElementById('lightbox');
        if (img) img.src = galleryImages[index] || '/galeri 1.png';
        if (lb) { lb.classList.add('active'); document.body.style.overflow = 'hidden'; }
      };
      window.closeLightbox = function() {
        const lb = document.getElementById('lightbox');
        if (lb) { lb.classList.remove('active'); document.body.style.overflow = ''; }
      };
      window.navLightbox = function(dir) {
        currentLightboxIndex = (currentLightboxIndex + dir + galleryImages.length) % galleryImages.length;
        const img = document.getElementById('lightboxImg');
        if (img) img.src = galleryImages[currentLightboxIndex] || '/galeri 1.png';
      };
      function generateQR(id, text, color) {
        const el = document.getElementById(id);
        if (el && typeof QRCode !== 'undefined') {
          el.innerHTML = '';
          new QRCode(el, {
            text: text, width: 160, height: 160,
            colorDark: color || '#2d5a3d',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
          });
        }
      }
      setTimeout(() => {
        const orderUrl = window.location.href.split('#')[0] + '#Order';
        generateQR('qrMain', orderUrl, '#2d5a3d');
      }, 500);
      function initMap() {
        if (typeof L === 'undefined') { setTimeout(initMap, 200); return; }
        const container = document.getElementById('map');
        if (!container) return;
        const map = L.map('map', { center: [1.0456, 104.0296], zoom: 15, zoomControl: true });
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; OpenStreetMap &copy; CARTO', maxZoom: 19
        }).addTo(map);
        const cafeIcon = L.divIcon({
          className: 'custom-marker',
          html: '<div style="background: linear-gradient(135deg, #ea580c, #ff8c42); width: 36px; height: 36px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 3px 12px rgba(234,88,12,0.5); border: 2px solid #fff;"><span style="transform: rotate(45deg); font-size: 16px;">☕</span></div>',
          iconSize: [36, 36], iconAnchor: [18, 36]
        });
        L.marker([1.0456, 104.0296], { icon: cafeIcon }).addTo(map)
          .bindPopup('<div style="font-family:Quicksand,sans-serif;text-align:center;padding:6px;"><strong style="color:#2d5a3d;font-size:15px;">☕ Titik Kumpul</strong><br><span style="font-size:12px;color:#666;">Jl. Contoh No.123, Batam</span><br><span style="font-size:11px;color:#ea580c;">🕐 08.00 - 22.00</span></div>').openPopup();
        L.circle([1.0456, 104.0296], {
          color: '#2d5a3d', fillColor: '#2d5a3d', fillOpacity: 0.1, radius: 180
        }).addTo(map);
      }
      setTimeout(initMap, 300);
      const form = document.getElementById('reviewForm');
      if (form) {
        form.addEventListener('submit', function(e) {
          e.preventDefault();
          const name = document.getElementById('reviewName').value.trim();
          const text = document.getElementById('reviewText').value.trim();
          const rating = parseInt(document.getElementById('reviewRating').value);
          let stars = '';
          for (let i = 0; i < rating; i++) stars += '★';
          for (let j = rating; j < 5; j++) stars += '☆';
          const list = document.getElementById('reviewsList');
          if (list) {
            const newItem = document.createElement('div');
            newItem.className = 'review-item';
            newItem.innerHTML = '<div class="review-header"><span class="review-name">' + name + '</span><span class="review-stars">' + stars + '</span></div><p class="review-text">' + text + '</p>';
            list.insertBefore(newItem, list.firstChild);
          }
          showToast('Terima kasih atas ulasan Anda!');
          this.reset();
        });
      }
    })();
    `;
    document.body.appendChild(script);
  }, []);

  return (
    <div>
      <div id="scrollProgress"></div>
      <div className="toast-container" id="toastContainer"></div>
      <nav id="navbar">
        <div className="nav-logo">
          <div className="nav-logo-circle">
            <img src="/logo.jpe" alt="Logo Titik Kumpul" />
          </div>
          <span>Titik Kumpul</span>
        </div>
        <ul id="navLinks">
          <li><a href="#Home" className="nav-link active">Beranda</a></li>
          <li><a href="#Menu" className="nav-link">Menu</a></li>
          <li><a href="#Gallery" className="nav-link">Galeri</a></li>
          <li><a href="#Order" className="nav-link">Pesan</a></li>
          <li><a href="#Review" className="nav-link">Ulasan</a></li>
        </ul>
        <div className="nav-icons">
          <div className="cart-wrapper">
            <a href="#Order" title="Pesan">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      <section className="hero-bg" id="Home">
        <div className="hero-content">
          <p className="hero-eyebrow">Coffee Brewers & Cafe</p>
          <h1>Cafe<br/><span>Titik Kumpul</span></h1>
          <p className="hero-subtitle">Tempat berkumpul yang nyaman dengan kopi berkualitas dan hidangan lezat untuk setiap momen spesial</p>
          <div className="hero-buttons">
            <a href="#Menu" className="btn-primary">Lihat Menu</a>
            <a href="#Order" className="btn-secondary">Scan QR Pesan</a>
          </div>
        </div>
        <div className="scroll-indicator">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </div>
      </section>

      <section id="Menu">
        <div className="container">
          <div className="section-header reveal">
            <p className="section-eyebrow">Koleksi Kami</p>
            <h2 className="section-title">Menu Pilihan</h2>
            <p className="section-subtitle">Nikmati berbagai hidangan dan minuman terbaik dengan bahan berkualitas</p>
          </div>
          <div className="menu-showcase">
            <div className="menu-card reveal" onClick={() => window.openModal?.('menu1Modal')}>
              <img src="/menu 1.webp" alt="Menu Halaman 1" loading="lazy" />
              <div className="menu-card-label">
                <h3>Menu Halaman 1</h3>
                <p>Klik untuk melihat detail</p>
              </div>
            </div>
            <div className="menu-info reveal">
              <h3>Dua Halaman Kelezatan</h3>
              <p>Menu kami dirancang khusus untuk memberikan pengalaman kuliner yang tak terlupakan. Dari kopi spesialti hingga hidangan utama yang lezat.</p>
              <ul className="menu-features">
                <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> Bahan Segar Berkualitas</li>
                <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> Resep Khas & Unik</li>
                <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> Harga Terjangkau</li>
                <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg> Porsi Mengenyangkan</li>
              </ul>
              <div className="menu-actions">
                <button className="btn-primary" onClick={() => window.openModal?.('menu1Modal')}>Lihat Menu 1</button>
                <button className="btn-secondary" onClick={() => window.openModal?.('menu2Modal')}>Lihat Menu 2</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="Gallery">
        <div className="container">
          <div className="section-header reveal">
            <p className="section-eyebrow">Suasana Kami</p>
            <h2 className="section-title">Galeri</h2>
            <p className="section-subtitle">Lihat suasana hangat dan nyaman di Titik Kumpul Coffee Brewers</p>
          </div>
          <div className="gallery-grid reveal">
            {[0,1,2,3,4,5,6].map(i => (
              <div key={i} className="gallery-item" onClick={() => window.openLightbox?.(i)}>
                <img src={`/galeri ${i+1}.png`} alt={`Galeri ${i+1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="lightbox" id="lightbox">
        <button className="lightbox-close" onClick={() => window.closeLightbox?.()}>&times;</button>
        <button className="lightbox-nav lightbox-prev" onClick={() => window.navLightbox?.(-1)}>&#8249;</button>
        <img id="lightboxImg" src="" alt="Gallery" />
        <button className="lightbox-nav lightbox-next" onClick={() => window.navLightbox?.(1)}>&#8250;</button>
      </div>

      <section id="Order">
        <div className="container">
          <div className="section-header reveal">
            <p className="section-eyebrow">Pemesanan Cepat</p>
            <h2 className="section-title">Scan & Pesan</h2>
            <p className="section-subtitle">Scan kode QR untuk melihat menu dan memesan langsung ke kasir kami</p>
          </div>
          <div className="order-layout reveal">
            <div className="qr-panel">
              <h3>Pesan Sekarang</h3>
              <p className="qr-subtitle">Arahkan kamera HP ke kode QR ini</p>
              <div className="qr-main-wrapper">
                <div id="qrMain"></div>
              </div>
              <p style={{fontSize: '12px', color: 'rgba(255,255,255,0.6)', marginBottom: '14px'}}>
                Scan QR → Lihat Menu → Pesan
              </p>
              <div className="qr-features">
                {[
                  {icon: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z', label: 'Lihat Menu'},
                  {icon: 'M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z M3 6h18', label: 'Pilih Item'},
                  {icon: 'M22 11.08V12a10 10 0 1 1-5.93-9.14', label: 'Langsung Kasir'},
                  {icon: 'M12 12m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M12 6v6l4 2', label: 'Proses Cepat'}
                ].map((item, i) => (
                  <div key={i} className="qr-feature">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d={item.icon}/>
                    </svg>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="map-panel">
              <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-10a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Lokasi Kami
              </h3>
              <div id="map"></div>
              <div className="map-info">
                <div className="map-info-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <span>+62 812-3456-7890</span>
                </div>
                <div className="map-info-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span>08.00 - 22.00 WIB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="Review">
        <div className="container">
          <div className="section-header reveal">
            <p className="section-eyebrow">Testimoni</p>
            <h2 className="section-title">Ulasan Pelanggan</h2>
            <p className="section-subtitle">Bagaimana pengalaman Anda di Titik Kumpul? Bagikan ulasan Anda</p>
          </div>
          <div className="review-layout">
            <div className="review-form-card reveal-left">
              <h3>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                Tulis Ulasan
              </h3>
              <form id="reviewForm">
                <div className="form-group">
                  <label htmlFor="reviewName">Nama Anda</label>
                  <input type="text" id="reviewName" required placeholder="Tulis nama Anda" />
                </div>
                <div className="form-group">
                  <label htmlFor="reviewText">Ulasan</label>
                  <textarea id="reviewText" rows="4" required placeholder="Bagikan pengalaman Anda..."></textarea>
                </div>
                <div className="form-group">
                  <label htmlFor="reviewRating">Penilaian</label>
                  <select id="reviewRating">
                    <option value="5">★★★★★ Sangat Baik</option>
                    <option value="4">★★★★☆ Baik</option>
                    <option value="3">★★★☆☆ Cukup</option>
                    <option value="2">★★☆☆☆ Kurang</option>
                    <option value="1">★☆☆☆☆ Buruk</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary" style={{width: '100%'}}>Kirim Ulasan</button>
              </form>
            </div>
            <div className="reviews-card reveal-right">
              <h3>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                Ulasan Terbaru
              </h3>
              <div id="reviewsList">
                <div className="review-item">
                  <div className="review-header">
                    <span className="review-name">John Doe</span>
                    <span className="review-stars">★★★★★</span>
                  </div>
                  <p className="review-text">Kopinya luar biasa! Suasana sangat nyaman dan pelayanan ramah. Pasti akan kembali lagi.</p>
                </div>
                <div className="review-item">
                  <div className="review-header">
                    <span className="review-name">Jane Smith</span>
                    <span className="review-stars">★★★★☆</span>
                  </div>
                  <p className="review-text">Makanannya enak dan harganya terjangkau. Tempat yang sempurna untuk berkumpul bersama teman.</p>
                </div>
                <div className="review-item">
                  <div className="review-header">
                    <span className="review-name">Budi Santoso</span>
                    <span className="review-stars">★★★★★</span>
                  </div>
                  <p className="review-text">Wifi cepat, cocok buat kerja remote. Kopi arabikanya enak banget!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-logo">
                <div className="footer-logo-circle">
                  <img src="/logo.jpe" alt="Logo Titik Kumpul" />
                </div>
                <span>Titik Kumpul</span>
              </div>
              <p className="footer-desc">Tempat berkumpul yang nyaman dengan kopi berkualitas dan hidangan lezat untuk setiap momen spesial Anda.</p>
            </div>
            <div className="footer-col">
              <h4>Tautan Cepat</h4>
              <ul>
                <li><a href="#Home">Beranda</a></li>
                <li><a href="#Menu">Menu</a></li>
                <li><a href="#Gallery">Galeri</a></li>
                <li><a href="#Order">Pesan</a></li>
                <li><a href="#Review">Ulasan</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Kontak</h4>
              <ul className="footer-contact-list">
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  +62 812-3456-7890
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  info@titikkumpul.com
                </li>
                <li>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                  </svg>
                  Batam, Kepri
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Ikuti Kami</h4>
              <div className="social-links">
                <a href="https://instagram.com/titikkumpul" target="_blank" rel="noopener noreferrer" className="social-icon" title="Instagram">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="social-icon" title="WhatsApp">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                </a>
              </div>
              <p className="footer-social-desc">Hubungi kami untuk info lebih lanjut.</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Titik Kumpul Coffee Brewers. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>

      <div id="menu1Modal" className="modal" onClick={(e) => e.target.classList.contains('modal') && window.closeModal?.('menu1Modal')}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => window.closeModal?.('menu1Modal')}>&times;</button>
          <img src="/menu 1.webp" alt="Menu Halaman 1" className="modal-img" />
          <div className="modal-nav">
            <button onClick={() => { window.closeModal?.('menu1Modal'); setTimeout(() => window.openModal?.('menu2Modal'), 200); }}>Menu 2 →</button>
          </div>
        </div>
      </div>
      <div id="menu2Modal" className="modal" onClick={(e) => e.target.classList.contains('modal') && window.closeModal?.('menu2Modal')}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => window.closeModal?.('menu2Modal')}>&times;</button>
          <img src="/menu 2.webp" alt="Menu Halaman 2" className="modal-img" />
          <div className="modal-nav">
            <button onClick={() => { window.closeModal?.('menu2Modal'); setTimeout(() => window.openModal?.('menu1Modal'), 200); }}>← Menu 1</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;