import React, { useMemo, useState } from 'react';

const menu = [
  { id: 1, name: 'Paneer Butter Masala', category: 'Main Course', description: 'Soft paneer in a rich tomato and butter gravy', price: 220, tag: 'Vegetarian' },
  { id: 2, name: 'Chicken Biryani', category: 'Main Course', description: 'Fragrant basmati rice cooked with spices', price: 260, tag: 'Popular' },
  { id: 3, name: 'Masala Dosa', category: 'South Indian', description: 'Crispy dosa with potato masala and chutneys', price: 110, tag: 'Vegetarian' },
  { id: 4, name: 'Veg Fried Rice', category: 'Main Course', description: 'Wok-tossed rice with fresh vegetables', price: 160, tag: 'Vegetarian' },
  { id: 5, name: 'Gobi 65', category: 'Starters', description: 'Crispy cauliflower tossed with Indian spices', price: 150, tag: 'Vegetarian' },
  { id: 6, name: 'Fresh Lime Soda', category: 'Drinks', description: 'Fresh lime, soda and a little sweetness', price: 70, tag: 'Drink' },
  { id: 7, name: ' gulab Jamun', category: 'Desserts', description: 'Warm milk-solid dumplings in sugar syrup', price: 80, tag: 'Sweet' },
];

const categories = ['All', 'Starters', 'Main Course', 'South Indian', 'Drinks', 'Desserts'];

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [quantities, setQuantities] = useState({});
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState('5');
  const [comments, setComments] = useState('');
  const [feedback, setFeedback] = useState([]);
  const [error, setError] = useState('');

  const visibleMenu = useMemo(
    () => activeCategory === 'All' ? menu : menu.filter(item => item.category === activeCategory),
    [activeCategory]
  );

  const selectedItems = menu.filter(item => (quantities[item.id] || 0) > 0);
  const total = selectedItems.reduce((sum, item) => sum + item.price * quantities[item.id], 0);
  const selectedCount = selectedItems.reduce((sum, item) => sum + quantities[item.id], 0);

  function updateQuantity(id, value) {
    const next = Math.max(0, Math.min(20, Number(value) || 0));
    setQuantities(current => ({ ...current, [id]: next }));
  }

  function submitFeedback(event) {
    event.preventDefault();
    if (!customerName.trim() || !email.trim() || !comments.trim()) {
      setError('Please complete your name, email address and feedback before submitting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (comments.trim().length < 8) {
      setError('Please write at least 8 characters in your feedback.');
      return;
    }

    const entry = {
      id: Date.now(),
      name: customerName.trim(),
      rating: Number(rating),
      comments: comments.trim(),
      date: new Date().toLocaleDateString()
    };
    setFeedback(current => [entry, ...current]);
    setCustomerName('');
    setEmail('');
    setRating('5');
    setComments('');
    setError('');
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="TasteVille home">Taste<span>Ville</span><i>.</i></a>
        <nav aria-label="Main navigation">
          <a href="#menu">Our Menu</a>
          <a href="#about">Our Story</a>
          <a href="#feedback">Feedback</a>
        </nav>
        <a className="nav-order" href="#menu">Explore menu <span>↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span></span> GOOD FOOD. GOOD MOOD.</p>
            <h1>A little taste<br />of <em>happiness.</em></h1>
            <p className="hero-description">Fresh flavours, familiar favourites, and meals worth slowing down for. Find your next favourite at TasteVille.</p>
            <div className="hero-actions">
              <a className="primary-link" href="#menu">Explore our menu <span>→</span></a>
              <a className="text-link" href="#about">Get to know us</a>
            </div>
            <div className="hero-note"><strong>Made with care.</strong><span>Served with a whole lot of flavour.</span></div>
          </div>
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src="https://offloadmedia.feverup.com/secretdubai.co/wp-content/uploads/2023/08/11135116/Non-veg-thali-high-res-1024x819.jpg"
              alt="A colourful Indian thali with curries, rice, bread and side dishes"
            />
            <div className="photo-label"><span>01 /</span> A FEAST OF FLAVOUR</div>
            <div className="photo-stamp">FRESH<br />& TASTY</div>
          </div>
          <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="line"></span><span>EST. WITH LOVE</span></div>
        </section>

        <section className="intro-section" id="about">
          <div className="section-kicker">WELCOME TO TASTEVILLE</div>
          <div className="intro-grid">
            <h2>Good food brings<br />people <em>together.</em></h2>
            <p>Whether it is a quick bite or a meal with your favourite people, we believe every plate should be full of flavour. Take a look around, choose what you love, and tell us how we did.</p>
          </div>
        </section>

        <section className="menu-section" id="menu">
          <div className="menu-heading">
            <div>
              <div className="section-kicker">SOMETHING FOR EVERY CRAVING</div>
              <h2>Explore the <em>menu.</em></h2>
            </div>
            <p>Pick your favourites and set the quantity.<br />Your selection and total update instantly.</p>
          </div>

          <div className="category-tabs" role="group" aria-label="Filter menu by category">
            {categories.map(category => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? 'category-tab active' : 'category-tab'}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
              >{category}</button>
            ))}
          </div>

          <div className="table-wrap">
            <table className="menu-table">
              <thead><tr><th scope="col">DISH</th><th scope="col">CATEGORY</th><th scope="col">PRICE</th><th scope="col">QUANTITY</th></tr></thead>
              <tbody>
                {visibleMenu.map(item => (
                  <tr key={item.id}>
                    <td className="dish-cell"><strong>{item.name}</strong><span>{item.description}</span></td>
                    <td><span className="category-label">{item.category}</span></td>
                    <td className="price-cell">₹{item.price}</td>
                    <td>
                      <div className="quantity-control">
                        <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => updateQuantity(item.id, (quantities[item.id] || 0) - 1)} disabled={!quantities[item.id]}>−</button>
                        <input aria-label={`Quantity of ${item.name}`} type="number" min="0" max="20" value={quantities[item.id] || 0} onChange={e => updateQuantity(item.id, e.target.value)} />
                        <button type="button" aria-label={`Add one ${item.name}`} onClick={() => updateQuantity(item.id, (quantities[item.id] || 0) + 1)} disabled={(quantities[item.id] || 0) >= 20}>+</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="order-summary" aria-live="polite">
            <div><span className="summary-label">YOUR SELECTION</span><strong>{selectedCount} {selectedCount === 1 ? 'item' : 'items'} selected</strong></div>
            <div className="summary-items">
              {selectedItems.length ? selectedItems.map(item => <span key={item.id}>{item.name} × {quantities[item.id]}</span>) : <span>No items selected yet</span>}
            </div>
            <div className="summary-total"><span>ESTIMATED TOTAL</span><strong>₹{total}</strong></div>
          </div>
          <p className="menu-note">* Prices are in Indian Rupees. This is a menu selection demo; no payment or order is placed.</p>
        </section>

        <section className="feedback-section" id="feedback">
          <div className="feedback-intro">
            <div className="section-kicker">WE'RE LISTENING</div>
            <h2>Your thoughts<br />make us <em>better.</em></h2>
            <p>Had a meal with us? Share your experience. Your feedback helps us make every visit a little better.</p>
            <div className="feedback-aside">A GOOD MEAL IS EVEN BETTER<br />WHEN IT COMES WITH GOOD COMPANY.</div>
          </div>
          <div className="feedback-form-area">
            <form onSubmit={submitFeedback} noValidate>
              <div className="form-heading"><span>01 / YOUR EXPERIENCE</span><span>ALL FIELDS REQUIRED</span></div>
              <label htmlFor="customerName">Your name</label>
              <input id="customerName" type="text" placeholder="Enter your name" value={customerName} onChange={e => setCustomerName(e.target.value)} />
              <label htmlFor="email">Email address</label>
              <input id="email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              <label htmlFor="rating">How was your experience?</label>
              <select id="rating" value={rating} onChange={e => setRating(e.target.value)}>
                <option value="5">5 — Excellent</option>
                <option value="4">4 — Very good</option>
                <option value="3">3 — Good</option>
                <option value="2">2 — Could be better</option>
                <option value="1">1 — Needs improvement</option>
              </select>
              <label htmlFor="comments">Your feedback</label>
              <textarea id="comments" rows="5" placeholder="Tell us what you liked or what we can improve..." value={comments} onChange={e => setComments(e.target.value)} />
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="submit-button" type="submit">Submit feedback <span>→</span></button>
            </form>

            <div className="feedback-results" aria-live="polite">
              <div className="results-heading"><span>02 / CUSTOMER VOICES</span><span>{feedback.length} {feedback.length === 1 ? 'RESPONSE' : 'RESPONSES'}</span></div>
              {feedback.length === 0 ? (
                <p className="empty-feedback">Your feedback will appear here after you submit the form.</p>
              ) : feedback.map(entry => (
                <article className="feedback-card" key={entry.id}>
                  <div className="feedback-card-top"><strong>{entry.name}</strong><span>{'★'.repeat(entry.rating)}<span className="empty-stars">{'☆'.repeat(5 - entry.rating)}</span></span></div>
                  <p>{entry.comments}</p>
                  <small>{entry.date}</small>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">Taste<span>Ville</span><i>.</i></a>
        <p>Good food. Good mood. Always.</p>
        <a href="#home">BACK TO TOP ↑</a>
        <small>© {new Date().getFullYear()} TasteVille. Made with care.</small>
      </footer>
    </div>
  );
}

export default App;
