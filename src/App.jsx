import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header>
      <nav>
        <div className="logo">🚀 XYZ CORP</div>
        <ul className="nav-list">
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

function MainContent() {
  return (
    <main>
      <div className="company-detail-left">
        <h1>Welcome to XYZ Corp</h1>
        <p>Your Trusted Partner in Excellence</p>
        <img src="https://placehold.co/300x300" />
      </div>

      <div className="company-detail-right">
        <h2>About Our Company</h2>
        <p>Welcome to XYZ Corp, where excellence meets innovation...</p>
        <button className="learn-button">Learn More</button>
      </div>
    </main>
  );
}

function Button() {
  return (
    <button className="add-to-cart-button-secondary">
      Add to Cart
    </button>
  );
}

function ProductSection() {
  return (
    <section className="product-section">
      <div className="product-card-list">

        <div className="product-card">
          <h3>Premium Bluetooth Headphones</h3>
          <Button />
        </div>

        <div className="product-card">
          <h3>Classic Leather Watch</h3>
          <Button />
        </div>

        <div className="product-card">
          <h3>Organic Green Tea</h3>
          <Button />
        </div>

      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>&copy; 2023 Your Ecommerce Store. All rights reserved.</p>
    </footer>
  );
}

export default App;
