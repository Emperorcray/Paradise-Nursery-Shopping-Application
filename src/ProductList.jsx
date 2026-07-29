import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

const plantsArray = [
  {
    category: 'Aromatic Plants',
    plants: [
      {
        name: 'Lavender',
        image:
          'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?auto=format&fit=crop&w=400&q=80',
        description:
          'Lavender is prized for its soothing fragrance and delicate purple blooms, perfect for relaxation.',
        cost: '$20',
      },
      {
        name: 'Rosemary',
        image:
          'https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=400&q=80',
        description:
          'Rosemary offers a piney, savory aroma and is a favorite herb for cooking and fragrance.',
        cost: '$15',
      },
      {
        name: 'Mint',
        image:
          'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=400&q=80',
        description:
          'Mint brings a cool, refreshing scent to any room and is easy to grow indoors.',
        cost: '$12',
      },
    ],
  },
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image:
          'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?auto=format&fit=crop&w=400&q=80',
        description:
          'Snake Plant is famous for filtering indoor air and thrives with very little care.',
        cost: '$18',
      },
      {
        name: 'Spider Plant',
        image:
          'https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=400&q=80',
        description:
          'Spider Plant is a hardy, fast-growing plant known for removing toxins from the air.',
        cost: '$14',
      },
      {
        name: 'Peace Lily',
        image:
          'https://images.unsplash.com/photo-1616500163246-7e59a1b7a4e4?auto=format&fit=crop&w=400&q=80',
        description:
          'Peace Lily purifies the air while producing elegant white blooms year-round.',
        cost: '$22',
      },
    ],
  },
  {
    category: 'Medicinal Plants',
    plants: [
      {
        name: 'Aloe Vera',
        image:
          'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=400&q=80',
        description:
          'Aloe Vera produces a soothing gel long used for skin care and minor burns.',
        cost: '$16',
      },
      {
        name: 'Echinacea',
        image:
          'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=400&q=80',
        description:
          'Echinacea is a vibrant flowering plant traditionally used to support the immune system.',
        cost: '$19',
      },
      {
        name: 'Chamomile',
        image:
          'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80',
        description:
          'Chamomile grows delicate daisy-like flowers and is best known as a calming tea herb.',
        cost: '$13',
      },
    ],
  },
];

function Navbar({ quantity, onPlantsClick, onCartClick, onAboutUsClick, onHomeClick }) {
  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={onHomeClick}>
        <span className="navbar-logo">🌿</span>
        <span className="navbar-title">Paradise Nursery</span>
      </div>
      <div className="navbar-links">
        <a href="#!" onClick={(e) => { e.preventDefault(); onPlantsClick(); }}>
          Plants
        </a>
        <a href="#!" onClick={(e) => { e.preventDefault(); onAboutUsClick(); }}>
          About Us
        </a>
        <a
          href="#!"
          className="navbar-cart-link"
          onClick={(e) => { e.preventDefault(); onCartClick(); }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          {quantity > 0 && <span className="cart-badge">{quantity}</span>}
        </a>
      </div>
    </nav>
  );
}

function ProductList() {
  const [showLandingPage, setShowLandingPage] = useState(true);
  const [showCart, setShowCart] = useState(false);
  const [showAboutUs, setShowAboutUs] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleGetStarted = () => {
    setShowLandingPage(false);
    setShowCart(false);
  };

  const handleHomeClick = () => {
    setShowLandingPage(true);
    setShowCart(false);
  };

  const handlePlantsClick = () => {
    setShowLandingPage(false);
    setShowCart(false);
  };

  const handleCartClick = () => {
    setShowCart(true);
    setShowLandingPage(false);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  if (showLandingPage) {
    return (
      <div className="landing-page">
        <Navbar
          quantity={totalQuantity}
          onPlantsClick={handlePlantsClick}
          onCartClick={handleCartClick}
          onAboutUsClick={() => setShowAboutUs(true)}
          onHomeClick={handleHomeClick}
        />
        <div className="landing-content">
          <div className="landing-text">
            <h1>Welcome to Paradise Nursery</h1>
            <p>
              Discover a curated collection of aromatic, air-purifying, and
              medicinal houseplants that bring calm and clean air into your
              home. Every plant is nurtured with care before it reaches you.
            </p>
            <button className="get-started-button" onClick={handleGetStarted}>
              Get Started
            </button>
          </div>
        </div>
        {showAboutUs && <AboutUs onClose={() => setShowAboutUs(false)} />}
      </div>
    );
  }

  if (showCart) {
    return (
      <div>
        <Navbar
          quantity={totalQuantity}
          onPlantsClick={handlePlantsClick}
          onCartClick={handleCartClick}
          onAboutUsClick={() => setShowAboutUs(true)}
          onHomeClick={handleHomeClick}
        />
        <CartItem onContinueShopping={handleContinueShopping} />
        {showAboutUs && <AboutUs onClose={() => setShowAboutUs(false)} />}
      </div>
    );
  }

  return (
    <div>
      <Navbar
        quantity={totalQuantity}
        onPlantsClick={handlePlantsClick}
        onCartClick={handleCartClick}
        onAboutUsClick={() => setShowAboutUs(true)}
        onHomeClick={handleHomeClick}
      />
      <div className="product-list-container">
        {plantsArray.map((section) => (
          <div key={section.category} className="product-section">
            <h2 className="product-section-title">{section.category}</h2>
            <div className="product-grid">
              {section.plants.map((plant) => (
                <div key={plant.name} className="product-card">
                  <img src={plant.image} alt={plant.name} className="product-image" />
                  <div className="product-card-body">
                    <h3>{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <p className="product-cost">{plant.cost}</p>
                    <button
                      className="add-to-cart-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={!!addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {showAboutUs && <AboutUs onClose={() => setShowAboutUs(false)} />}
    </div>
  );
}

export default ProductList;
