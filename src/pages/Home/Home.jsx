import "./index.css";

function App() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-content">
          <p>Miễn phí vận chuyển cho đơn hàng trên 5 triệu đồng</p>
          <p>Hotline: 1900-xxxx</p>
        </div>
      </div>

      <header className="header">
        <div className="container header-main">
          <div className="logo">
            <div className="logo-box">T</div>
            <span>TechStore</span>
          </div>

          <div className="search-box">
            <input type="text" placeholder="Tìm kiếm sản phẩm..." />
            <span className="search-icon">🔍</span>
          </div>

          <div className="header-actions">
            <div className="cart">
              🛒
              <span className="cart-count">3</span>
            </div>

            <button className="account-btn">
              <span>👤</span>
              <span>Tài khoản</span>
            </button>
          </div>
        </div>
      </header>

      <nav className="navbar">
        <div className="container nav-list">
          <a href="#">Tất cả sản phẩm</a>
          <a href="#">PC/Desktop</a>
          <a href="#">Laptop</a>
          <a href="#">Chuột</a>
          <a href="#">Bàn phím</a>
          <a href="#">Loa</a>
          <a href="#">Tai nghe</a>
          <a href="#">Card đồ họa</a>
        </div>
      </nav>

      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1>
              Thiết bị công nghệ
              <br />
              chính hãng, giá tốt nhất
            </h1>
            <p>
              Chuyên cung cấp PC, Laptop, Linh kiện máy tính và phụ kiện gaming
              chất lượng cao
            </p>
            <button className="hero-btn">Khám phá ngay →</button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container features-grid">
          <div className="feature-item">
            <div className="feature-icon">🛡️</div>
            <div>
              <h3>Chính hãng 100%</h3>
              <p>Bảo hành toàn quốc</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">🚚</div>
            <div>
              <h3>Giao hàng nhanh</h3>
              <p>Miễn phí từ 5 triệu</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">⚡</div>
            <div>
              <h3>Giá tốt nhất</h3>
              <p>Cam kết hoàn tiền nếu rẻ hơn</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">🎧</div>
            <div>
              <h3>Hỗ trợ 24/7</h3>
              <p>Tư vấn nhiệt tình</p>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Sản phẩm nổi bật</h2>
              <p>Những sản phẩm được lựa chọn kỹ càng cho bạn</p>
            </div>
            <button className="view-all">Xem tất cả →</button>
          </div>

          <div className="product-grid three-cols">
            <div className="product-card">
              <div className="product-image">
                <span className="tag yellow">Bán chạy</span>
                <span className="tag pink second-tag">-7%</span>
                <img
                  src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1200&auto=format&fit=crop"
                  alt="Gaming PC"
                />
              </div>
              <div className="product-info">
                <h3>Gaming PC Core i9 RTX 4090</h3>
                <p className="product-meta">ASUS • PC/Desktop</p>
                <div className="price-box">
                  <span className="price">79.000.000 ₫</span>
                  <span className="old-price">85.000.000 ₫</span>
                </div>
                <div className="product-actions">
                  <button className="detail-btn">Xem chi tiết</button>
                  <button className="cart-btn">🛒</button>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img
                  src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop"
                  alt="Tai nghe"
                />
              </div>
              <div className="product-info">
                <h3>SteelSeries Arctis Nova Pro</h3>
                <p className="product-meta">SteelSeries • Tai nghe</p>
                <div className="price-box">
                  <span className="price">8.500.000 ₫</span>
                </div>
                <div className="product-actions">
                  <button className="detail-btn">Xem chi tiết</button>
                  <button className="cart-btn">🛒</button>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <span className="tag pink">-8%</span>
                <img
                  src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1200&auto=format&fit=crop"
                  alt="Card đồ họa"
                />
              </div>
              <div className="product-info">
                <h3>NVIDIA RTX 4070 Ti</h3>
                <p className="product-meta">NVIDIA • Card đồ họa</p>
                <div className="price-box">
                  <span className="price">23.000.000 ₫</span>
                  <span className="old-price">25.000.000 ₫</span>
                </div>
                <div className="product-actions">
                  <button className="detail-btn">Xem chi tiết</button>
                  <button className="cart-btn">🛒</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Sản phẩm mới</h2>
              <p>Cập nhật những công nghệ mới nhất</p>
            </div>
            <button className="view-all">Xem tất cả →</button>
          </div>

          <div className="product-grid two-cols">
            <div className="product-card">
              <div className="product-image">
                <span className="tag blue">Mới</span>
                <img
                  src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1200&auto=format&fit=crop"
                  alt="Laptop"
                />
              </div>
              <div className="product-info">
                <h3>Laptop Gaming ASUS ROG Strix G16</h3>
                <p className="product-meta">ASUS • Laptop</p>
                <div className="price-box">
                  <span className="price">45.000.000 ₫</span>
                </div>
                <div className="product-actions">
                  <button className="detail-btn">Xem chi tiết</button>
                  <button className="cart-btn">🛒</button>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <span className="tag blue">Mới</span>
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
                  alt="CPU"
                />
              </div>
              <div className="product-info">
                <h3>Intel Core i7-13700K</h3>
                <p className="product-meta">Intel • CPU</p>
                <div className="price-box">
                  <span className="price">11.000.000 ₫</span>
                </div>
                <div className="product-actions">
                  <button className="detail-btn">Xem chi tiết</button>
                  <button className="cart-btn">🛒</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Sản phẩm bán chạy</h2>
              <p>Được khách hàng tin tưởng và lựa chọn</p>
            </div>
            <button className="view-all">Xem tất cả →</button>
          </div>

          <div className="product-grid two-cols">
            <div className="product-card">
              <div className="product-image">
                <span className="tag yellow">Bán chạy</span>
                <span className="tag pink second-tag">-7%</span>
                <img
                  src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1200&auto=format&fit=crop"
                  alt="Gaming PC"
                />
              </div>
              <div className="product-info">
                <h3>Gaming PC Core i9 RTX 4090</h3>
                <p className="product-meta">ASUS • PC/Desktop</p>
                <div className="price-box">
                  <span className="price">79.000.000 ₫</span>
                  <span className="old-price">85.000.000 ₫</span>
                </div>
                <div className="product-actions">
                  <button className="detail-btn">Xem chi tiết</button>
                  <button className="cart-btn">🛒</button>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <span className="tag yellow">Bán chạy</span>
                <span className="tag pink second-tag">-13%</span>
                <img
                  src="https://images.unsplash.com/photo-1613141412501-9012977f1969?q=80&w=1200&auto=format&fit=crop"
                  alt="Chuột"
                />
              </div>
              <div className="product-info">
                <h3>Logitech G Pro X Superlight</h3>
                <p className="product-meta">Logitech • Chuột</p>
                <div className="price-box">
                  <span className="price">2.800.000 ₫</span>
                  <span className="old-price">3.200.000 ₫</span>
                </div>
                <div className="product-actions">
                  <button className="detail-btn">Xem chi tiết</button>
                  <button className="cart-btn">🛒</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta-content">
          <h2>Bạn cần tư vấn?</h2>
          <p>Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ bạn 24/7</p>
          <button className="cta-btn">🎧 Liên hệ ngay: 1900-xxxx</button>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <div className="logo footer-logo">
              <div className="logo-box">T</div>
              <span>TechStore</span>
            </div>
            <p className="footer-desc">
              Chuyên cung cấp thiết bị công nghệ và linh kiện máy tính chính
              hãng, uy tín hàng đầu Việt Nam.
            </p>
            <div className="socials">
              <a href="#">f</a>
              <a href="#">ig</a>
              <a href="#">yt</a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Liên kết nhanh</h3>
            <ul>
              <li><a href="#">Sản phẩm</a></li>
              <li><a href="#">Tài khoản</a></li>
              <li><a href="#">Đơn hàng</a></li>
              <li><a href="#">Về chúng tôi</a></li>
              <li><a href="#">Liên hệ</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Danh mục</h3>
            <ul>
              <li><a href="#">PC/Desktop</a></li>
              <li><a href="#">Laptop</a></li>
              <li><a href="#">Chuột</a></li>
              <li><a href="#">Bàn phím</a></li>
              <li><a href="#">Card đồ họa</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Liên hệ</h3>
            <ul className="contact-list">
              <li>📍 123 Đường ABC, Quận 1, TP.HCM</li>
              <li>📞 1900-xxxx</li>
              <li>✉️ support@techstore.com</li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>© 2026 TechStore. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;