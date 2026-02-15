import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart, Home, Package, Trash2, Plus, ArrowLeft, Star, User, LogOut, X, Moon, Sun } from 'lucide-react';

const EcommerceStore = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviewsToShow, setReviewsToShow] = useState({});
  const [isLoadingReviews, setIsLoadingReviews] = useState(false);
  const reviewsEndRef = useRef(null);
  
  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);
  
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [authForm, setAuthForm] = useState({ email: '', password: '', name: '' });
  
  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);
  
  // Save dark mode preference to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);
  
  // Toggle dark mode function
  const toggleDarkMode = () => {
    setDarkMode(prevMode => !prevMode);
  };
  
  // Load users and current session from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCurrentUser(user);
      setIsAuthenticated(true);
      loadUserCart(user.email);
    }
  }, []);

  // Load user's cart
  const loadUserCart = (email) => {
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[email] && users[email].cart) {
      setCart(users[email].cart);
    }
  };

  // Save cart to user's account
  useEffect(() => {
    if (isAuthenticated && currentUser) {
      const users = JSON.parse(localStorage.getItem('users') || '{}');
      if (users[currentUser.email]) {
        users[currentUser.email].cart = cart;
        localStorage.setItem('users', JSON.stringify(users));
      }
    }
  }, [cart, isAuthenticated, currentUser]);

  const handleSignUp = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (users[authForm.email]) {
      alert('Email already exists!');
      return;
    }

    const newUser = {
      email: authForm.email,
      password: authForm.password,
      name: authForm.name,
      orders: [],
      cart: []
    };

    users[authForm.email] = newUser;
    localStorage.setItem('users', JSON.stringify(users));
    
    const userForSession = { email: newUser.email, name: newUser.name };
    setCurrentUser(userForSession);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(userForSession));
    setShowAuthModal(false);
    setAuthForm({ email: '', password: '', name: '' });
    alert('Account created successfully!');
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    
    if (!users[authForm.email]) {
      alert('Email not found!');
      return;
    }

    if (users[authForm.email].password !== authForm.password) {
      alert('Incorrect password!');
      return;
    }

    const userForSession = { 
      email: authForm.email, 
      name: users[authForm.email].name 
    };
    setCurrentUser(userForSession);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(userForSession));
    loadUserCart(authForm.email);
    setShowAuthModal(false);
    setAuthForm({ email: '', password: '', name: '' });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCart([]);
    localStorage.removeItem('currentUser');
    setCurrentPage('home');
  };

  const completeOrder = () => {
    if (!isAuthenticated) {
      alert('Please sign in to complete your order!');
      setShowAuthModal(true);
      return;
    }

    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    const order = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      items: [...cart],
      total: getTotal(),
      status: 'Completed'
    };

    if (users[currentUser.email]) {
      users[currentUser.email].orders = users[currentUser.email].orders || [];
      users[currentUser.email].orders.unshift(order);
      users[currentUser.email].cart = [];
      localStorage.setItem('users', JSON.stringify(users));
    }

    setCart([]);
    alert('Order placed successfully!');
    setCurrentPage('orders');
  };

  const generateReviews = (productId) => {
    const names = ['John D.', 'Sarah M.', 'Mike R.', 'Emily K.', 'David L.', 'Lisa P.', 'Tom W.', 'Anna B.', 'Chris H.', 'Rachel S.', 'Kevin J.', 'Michelle T.', 'James B.', 'Patricia G.', 'Robert L.', 'Jennifer W.', 'Michael C.', 'Linda D.', 'William H.', 'Elizabeth M.', 'Richard P.', 'Susan K.', 'Joseph T.', 'Jessica R.', 'Thomas S.'];
    
    const comments = {
      1: [
        'Amazing sound quality! Best headphones I\'ve ever owned.',
        'Great product, very comfortable for long listening sessions.',
        'The noise cancellation works perfectly.',
        'Battery life exceeds expectations!',
        'Worth every penny, highly recommended.',
        'Comfortable fit and excellent audio quality.',
        'Perfect for travel and daily commute.',
        'Build quality is outstanding.',
        'Clear sound with deep bass.',
        'Best purchase I made this year!'
      ],
      2: [
        'Perfect for tracking my workouts. Battery life is excellent!',
        'Love this watch! Stylish and functional.',
        'Accurate heart rate monitoring.',
        'Great fitness companion.',
        'Sleep tracking is very helpful.',
        'Water resistance works great!',
        'Easy to use interface.',
        'Syncs perfectly with my phone.',
        'Notifications are convenient.',
        'Best smartwatch in this price range.'
      ],
      3: [
        'My posture has improved significantly. Highly recommend!',
        'Solid build quality, very stable on my desk.',
        'Perfect height adjustment.',
        'Made my workspace much better.',
        'Sturdy and well-designed.',
        'No more neck pain!',
        'Easy to adjust and use.',
        'Great investment for health.',
        'Aluminum feels premium.',
        'Fits my laptop perfectly.'
      ],
      4: [
        'Works perfectly with my MacBook. All ports function great.',
        'Compact and powerful. Exactly what I needed!',
        'HDMI output is crystal clear.',
        'Fast data transfer speeds.',
        'Very portable and convenient.',
        'All ports work simultaneously.',
        'Great build quality.',
        'No overheating issues.',
        'Perfect for my setup.',
        'Excellent value for money.'
      ],
      5: [
        'The RGB lighting is stunning! Keys feel amazing to type on.',
        'Best keyboard for gaming and work. Love the tactile feedback.',
        'Mechanical switches are perfect.',
        'Customization options are endless.',
        'Very responsive keys.',
        'Build quality is exceptional.',
        'RGB effects are beautiful.',
        'Comfortable for long typing sessions.',
        'Anti-ghosting works flawlessly.',
        'Wrist rest is very comfortable.'
      ],
      6: [
        'Very comfortable and precise. Silent clicks are a bonus!',
        'Ergonomic design is perfect for my hand. No more wrist pain!',
        'Battery lasts forever!',
        'Tracking is incredibly accurate.',
        'Love the programmable buttons.',
        'Silent clicks are great for office.',
        'Fits my hand perfectly.',
        'Wireless connection is stable.',
        'DPI adjustment is useful.',
        'Best mouse I\'ve used.'
      ]
    };
    
    const reviews = [];
    const productComments = comments[productId] || comments[1];
    
    for (let i = 0; i < 50; i++) {
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 90));
      
      reviews.push({
        id: i + 1,
        user: names[i % names.length],
        rating: Math.floor(Math.random() * 2) + 4,
        comment: productComments[i % productComments.length],
        date: date.toISOString().split('T')[0]
      });
    }
    
    return reviews;
  };

  const [reviews] = useState({
    1: generateReviews(1),
    2: generateReviews(2),
    3: generateReviews(3),
    4: generateReviews(4),
    5: generateReviews(5),
    6: generateReviews(6)
  });

  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  const products = [
    { 
      id: 1, 
      name: 'Wireless Headphones', 
      price: 79.99, 
      description: 'Premium sound quality',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      detailedDescription: 'Experience crystal-clear audio with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and comfortable over-ear design.',
      features: ['Active Noise Cancellation', '30-hour battery life', 'Bluetooth 5.0', 'Comfortable padding', 'Foldable design'],
      specs: { brand: 'TechAudio', weight: '250g', warranty: '2 years' }
    },
    { 
      id: 2, 
      name: 'Smart Watch', 
      price: 199.99, 
      description: 'Track your fitness goals',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
      detailedDescription: 'Stay connected and track your health with our advanced smartwatch. Monitor heart rate, sleep patterns, and daily activity with precision.',
      features: ['Heart rate monitor', 'Sleep tracking', 'GPS enabled', 'Water resistant', '7-day battery life'],
      specs: { brand: 'FitTech', display: '1.4" AMOLED', warranty: '1 year' }
    },
    { 
      id: 3, 
      name: 'Laptop Stand', 
      price: 49.99, 
      description: 'Ergonomic design',
      image: 'https://images.unsplash.com/photo-1624705011411-81d1e21c7e90?w=400&h=300&fit=crop',
      detailedDescription: 'Improve your posture and productivity with our adjustable aluminum laptop stand. Perfect for any workspace setup.',
      features: ['Adjustable height', 'Aluminum construction', 'Non-slip base', 'Cable management', 'Supports up to 17" laptops'],
      specs: { material: 'Aluminum', weight: '800g', warranty: '1 year' }
    },
    { 
      id: 4, 
      name: 'USB-C Hub', 
      price: 34.99, 
      description: 'Multiple ports',
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop',
      detailedDescription: 'Expand your connectivity options with our versatile USB-C hub. Features multiple ports for all your devices.',
      features: ['4K HDMI output', '3 USB 3.0 ports', 'SD card reader', '100W power delivery', 'Compact design'],
      specs: { brand: 'ConnectPro', ports: '7 ports', warranty: '1 year' }
    },
    { 
      id: 5, 
      name: 'Mechanical Keyboard', 
      price: 129.99, 
      description: 'RGB backlit keys',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
      detailedDescription: 'Elevate your typing experience with our premium mechanical keyboard. Customizable RGB lighting and tactile switches.',
      features: ['RGB backlighting', 'Mechanical switches', 'Programmable keys', 'Wrist rest included', 'Anti-ghosting'],
      specs: { brand: 'KeyMaster', switches: 'Blue switches', warranty: '2 years' }
    },
    { 
      id: 6, 
      name: 'Wireless Mouse', 
      price: 39.99, 
      description: 'Precision tracking',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop',
      detailedDescription: 'Navigate with precision using our ergonomic wireless mouse. Designed for comfort during extended use.',
      features: ['Ergonomic design', '3200 DPI sensor', 'Rechargeable battery', 'Silent clicks', '6 programmable buttons'],
      specs: { brand: 'ClickPro', battery: '60 days', warranty: '1 year' }
    },
  ];

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const viewProductDetails = (product) => {
    setSelectedProduct(product);
    setCurrentPage('productDetails');
    setReviewsToShow({ ...reviewsToShow, [product.id]: 10 });
  };

  const loadMoreReviews = (productId) => {
    if (isLoadingReviews) return;
    
    setIsLoadingReviews(true);
    
    setTimeout(() => {
      setReviewsToShow(prev => ({
        ...prev,
        [productId]: (prev[productId] || 10) + 10
      }));
      setIsLoadingReviews(false);
    }, 800);
  };

  const submitReview = (productId) => {
    if (newReview.comment.trim() === '') {
      alert('Please write a comment!');
      return;
    }

    const review = {
      id: Date.now(),
      user: 'You',
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    };

    setNewReview({ rating: 5, comment: '' });
    alert('Review submitted successfully!');
  };

  const getAverageRating = (productId) => {
    const productReviews = reviews[productId] || [];
    if (productReviews.length === 0) return 0;
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / productReviews.length).toFixed(1);
  };

  const StarRating = ({ rating, onRate = null, size = 20 }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={`${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : darkMode ? 'text-gray-600' : 'text-gray-300'
            } ${onRate ? 'cursor-pointer hover:scale-110 transition' : ''}`}
            onClick={() => onRate && onRate(star)}
          />
        ))}
      </div>
    );
  };

  const Navigation = () => (
    <nav className={`${darkMode ? 'bg-gray-900' : 'bg-indigo-600'} text-white p-4 shadow-lg transition-colors`}>
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">TechStore</h1>
        <div className="flex gap-6 items-center">
          <button
            onClick={() => setCurrentPage('home')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              currentPage === 'home' 
                ? darkMode ? 'bg-gray-800' : 'bg-indigo-700' 
                : darkMode ? 'hover:bg-gray-800' : 'hover:bg-indigo-500'
            }`}
          >
            <Home size={20} />
            Home
          </button>
          <button
            onClick={() => setCurrentPage('products')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              currentPage === 'products' 
                ? darkMode ? 'bg-gray-800' : 'bg-indigo-700' 
                : darkMode ? 'hover:bg-gray-800' : 'hover:bg-indigo-500'
            }`}
          >
            <Package size={20} />
            Products
          </button>

          {isAuthenticated && (
            <button
              onClick={() => setCurrentPage('orders')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                currentPage === 'orders' 
                  ? darkMode ? 'bg-gray-800' : 'bg-indigo-700' 
                  : darkMode ? 'hover:bg-gray-800' : 'hover:bg-indigo-500'
              }`}
            >
              <Package size={20} />
              My Orders
            </button>
          )}

          <button
            onClick={() => setCurrentPage('checkout')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition relative ${
              currentPage === 'checkout' 
                ? darkMode ? 'bg-gray-800' : 'bg-indigo-700' 
                : darkMode ? 'hover:bg-gray-800' : 'hover:bg-indigo-500'
            }`}
          >
            <ShoppingCart size={20} />
            Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>

          <button
            onClick={toggleDarkMode}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              darkMode ? 'hover:bg-gray-800' : 'hover:bg-indigo-500'
            }`}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-indigo-700'}`}>
                <User size={18} />
                <span className="text-sm">{currentUser.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  darkMode ? 'hover:bg-gray-800' : 'hover:bg-indigo-500'
                }`}
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setShowAuthModal(true);
                setAuthMode('signin');
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-indigo-700 hover:bg-indigo-500'
              }`}
            >
              <User size={20} />
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className={`text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Welcome to TechStore
        </h2>
        <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Your one-stop shop for premium tech accessories
        </p>
        <button
          onClick={() => setCurrentPage('products')}
          className={`px-8 py-4 rounded-lg text-lg font-semibold transition ${
            darkMode 
              ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          Shop Now
        </button>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        <div className={`text-center p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Free Shipping
          </h3>
          <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>On orders over $100</p>
        </div>
        <div className={`text-center p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Secure Payment
          </h3>
          <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>100% secure transactions</p>
        </div>
        <div className={`text-center p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Easy Returns
          </h3>
          <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>30-day return policy</p>
        </div>
      </div>
    </div>
  );

  const ProductsPage = () => (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h2 className={`text-4xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        Our Products
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {products.map(product => (
          <div 
            key={product.id} 
            className={`rounded-lg shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}
            onClick={() => viewProductDetails(product)}
          >
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {product.name}
              </h3>
              <p className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {product.description}
              </p>
              
              <div className="flex items-center gap-2 mb-4">
                <StarRating rating={Math.round(getAverageRating(product.id))} />
                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {getAverageRating(product.id)} ({reviews[product.id]?.length || 0} reviews)
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className={`text-2xl font-bold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                  ${product.price}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                    alert('Added to cart!');
                  }}
                  className={`px-4 py-2 rounded-lg transition flex items-center gap-2 ${
                    darkMode 
                      ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                >
                  <Plus size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ProductDetailsPage = () => {
    if (!selectedProduct) return null;

    const productReviews = reviews[selectedProduct.id] || [];
    const displayCount = reviewsToShow[selectedProduct.id] || 10;
    const displayedReviews = productReviews.slice(0, displayCount);
    const hasMoreReviews = displayCount < productReviews.length;

    useEffect(() => {
      const handleScroll = () => {
        if (reviewsEndRef.current && hasMoreReviews && !isLoadingReviews) {
          const rect = reviewsEndRef.current.getBoundingClientRect();
          const isVisible = rect.top <= window.innerHeight + 200;
          
          if (isVisible) {
            loadMoreReviews(selectedProduct.id);
          }
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, [selectedProduct.id, hasMoreReviews, displayCount, isLoadingReviews]);

    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <button
          onClick={() => setCurrentPage('products')}
          className={`flex items-center gap-2 mb-6 font-semibold transition ${
            darkMode ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-800'
          }`}
        >
          <ArrowLeft size={20} />
          Back to Products
        </button>

        <div className={`rounded-lg shadow-lg overflow-hidden mb-8 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>

            <div className="p-8">
              <h1 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {selectedProduct.name}
              </h1>
              
              <div className="flex items-center gap-3 mb-4">
                <StarRating rating={Math.round(getAverageRating(selectedProduct.id))} size={24} />
                <span className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {getAverageRating(selectedProduct.id)} out of 5 ({productReviews.length} reviews)
                </span>
              </div>

              <p className={`text-3xl font-bold mb-6 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                ${selectedProduct.price}
              </p>
              
              <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {selectedProduct.detailedDescription}
              </p>

              <div className="mb-6">
                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  Key Features:
                </h3>
                <ul className="space-y-2">
                  {selectedProduct.features.map((feature, index) => (
                    <li key={index} className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className={darkMode ? 'text-indigo-400' : 'text-indigo-600'}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  Specifications:
                </h3>
                <div className={`rounded-lg p-4 ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  {Object.entries(selectedProduct.specs).map(([key, value]) => (
                    <div key={key} className={`flex justify-between py-2 border-b last:border-0 ${
                      darkMode ? 'border-gray-600' : 'border-gray-200'
                    }`}>
                      <span className={`font-semibold capitalize ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                        {key}:
                      </span>
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-700'}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  addToCart(selectedProduct);
                  alert('Added to cart!');
                }}
                className={`w-full px-8 py-4 rounded-lg text-lg font-semibold transition flex items-center justify-center gap-2 ${
                  darkMode 
                    ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                <Plus size={24} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        <div className={`rounded-lg shadow-lg p-8 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <h2 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Customer Reviews
          </h2>

          <div className={`mb-8 pb-8 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Write a Review
            </h3>
            <div className="mb-4">
              <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                Your Rating:
              </label>
              <StarRating 
                rating={newReview.rating} 
                onRate={(rating) => setNewReview({ ...newReview, rating })}
                size={28}
              />
            </div>
            <div className="mb-4">
              <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                Your Review:
              </label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                placeholder="Share your experience with this product..."
                className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-800'
                }`}
                rows="4"
              />
            </div>
            <button
              onClick={() => submitReview(selectedProduct.id)}
              className={`px-6 py-3 rounded-lg transition font-semibold ${
                darkMode 
                  ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              Submit Review
            </button>
          </div>

          <div className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Showing {displayedReviews.length} of {productReviews.length} reviews
          </div>

          <div className="space-y-6">
            {displayedReviews.map(review => (
              <div key={review.id} className={`border-b pb-6 last:border-0 ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                      {review.user}
                    </p>
                    <StarRating rating={review.rating} size={18} />
                  </div>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {review.date}
                  </span>
                </div>
                <p className={`mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {review.comment}
                </p>
              </div>
            ))}
          </div>

          {hasMoreReviews && (
            <div ref={reviewsEndRef} className="mt-8 text-center py-4">
              <div className="inline-block">
                <div className={`animate-spin rounded-full h-8 w-8 border-b-2 ${
                  darkMode ? 'border-indigo-400' : 'border-indigo-600'
                }`}></div>
              </div>
              <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Loading more reviews...
              </p>
            </div>
          )}

          {!hasMoreReviews && productReviews.length > 10 && (
            <div className={`mt-8 text-center font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              You've reached the end of all reviews
            </div>
          )}
        </div>
      </div>
    );
  };

  const OrdersPage = () => {
    if (!isAuthenticated) {
      return (
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className={`text-center py-12 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <Package size={64} className={`mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            <p className={`text-xl mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Please sign in to view your orders
            </p>
            <button
              onClick={() => setShowAuthModal(true)}
              className={`px-6 py-3 rounded-lg transition ${
                darkMode 
                  ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              Sign In
            </button>
          </div>
        </div>
      );
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    const userOrders = users[currentUser.email]?.orders || [];

    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h2 className={`text-4xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          My Orders
        </h2>

        {userOrders.length === 0 ? (
          <div className={`text-center py-12 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <Package size={64} className={`mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
            <p className={`text-xl mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              You haven't placed any orders yet
            </p>
            <button
              onClick={() => setCurrentPage('products')}
              className={`px-6 py-3 rounded-lg transition ${
                darkMode 
                  ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {userOrders.map(order => (
              <div key={order.id} className={`rounded-lg shadow-md p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <div className={`flex justify-between items-start mb-4 border-b pb-4 ${
                  darkMode ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <div>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Order ID: #{order.id}
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      Date: {order.date}
                    </p>
                    <p className="text-sm font-semibold text-green-600 mt-1">{order.status}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-bold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                      ${order.total}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {order.items.map(item => (
                    <div key={item.id} className={`flex items-center gap-4 border-b pb-3 last:border-0 ${
                      darkMode ? 'border-gray-700' : 'border-gray-200'
                    }`}>
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                          {item.name}
                        </h4>
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <p className={`font-semibold ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const CheckoutPage = () => (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h2 className={`text-4xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        Checkout
      </h2>
      
      {cart.length === 0 ? (
        <div className={`text-center py-12 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <ShoppingCart size={64} className={`mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
          <p className={`text-xl mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Your cart is empty
          </p>
          <button
            onClick={() => setCurrentPage('products')}
            className={`px-6 py-3 rounded-lg transition ${
              darkMode 
                ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className={`rounded-lg shadow-md p-6 flex items-center justify-between ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <div className="flex items-center gap-4 flex-1">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {item.name}
                  </h3>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    ${item.price} each
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className={`px-3 py-1 rounded transition ${
                      darkMode 
                        ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                    }`}
                  >
                    -
                  </button>
                  <span className={`text-lg font-semibold w-8 text-center ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className={`px-3 py-1 rounded transition ${
                      darkMode 
                        ? 'bg-gray-700 hover:bg-gray-600 text-white' 
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                    }`}
                  >
                    +
                  </button>
                </div>
                
                <div className={`text-xl font-bold w-24 text-right ${
                  darkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition"
                  title="Remove from cart"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
          
          <div className={`rounded-lg p-6 mt-6 ${darkMode ? 'bg-gray-800' : 'bg-indigo-50'}`}>
            <div className={`flex justify-between items-center text-2xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              <span>Total:</span>
              <span className={darkMode ? 'text-indigo-400' : 'text-indigo-600'}>
                ${getTotal()}
              </span>
            </div>
            <button 
              onClick={completeOrder}
              className={`w-full py-4 rounded-lg text-lg font-semibold transition ${
                darkMode 
                  ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {isAuthenticated ? 'Complete Order' : 'Sign In to Complete Order'}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <Navigation />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'products' && <ProductsPage />}
      {currentPage === 'productDetails' && <ProductDetailsPage />}
      {currentPage === 'checkout' && <CheckoutPage />}
      {currentPage === 'orders' && <OrdersPage />}
      
      {showAuthModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`rounded-lg shadow-xl max-w-md w-full p-8 relative ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            <button
              onClick={() => setShowAuthModal(false)}
              className={`absolute top-4 right-4 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <X size={24} />
            </button>

            <h2 className={`text-3xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
            </h2>

            <form onSubmit={authMode === 'signin' ? handleSignIn : handleSignUp}>
              {authMode === 'signup' && (
                <div className="mb-4">
                  <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                    Name
                  </label>
                  <input
                    type="text"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white' 
                        : 'bg-white border-gray-300 text-gray-800'
                    }`}
                    required
                  />
                </div>
              )}

              <div className="mb-4">
                <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                  Email
                </label>
                <input
                  type="email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-800'
                  }`}
                  required
                />
              </div>

              <div className="mb-6">
                <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-800'}`}>
                  Password
                </label>
                <input
                  type="password"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-800'
                  }`}
                  required
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-lg font-semibold transition ${
                  darkMode 
                    ? 'bg-indigo-500 hover:bg-indigo-600 text-white' 
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <p className={`mt-4 text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {authMode === 'signin' ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => {
                  setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
                  setAuthForm({ email: '', password: '', name: '' });
                }}
                className={`font-semibold ${
                  darkMode 
                    ? 'text-indigo-400 hover:text-indigo-300' 
                    : 'text-indigo-600 hover:text-indigo-700'
                }`}
              >
                {authMode === 'signin' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EcommerceStore;
