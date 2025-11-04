'use client'

import { useState } from 'react'
import { Home, Search, Heart, User, MapPin, SlidersHorizontal, Clock, Star, Bookmark, Package, ChevronRight, ArrowLeft } from 'lucide-react'

type View = 'home' | 'search' | 'favorites' | 'profile' | 'restaurant' | 'orders'

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home')
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null)

  const openRestaurant = (restaurant: any) => {
    setSelectedRestaurant(restaurant)
    setCurrentView('restaurant')
  }

  const closeRestaurant = () => {
    setCurrentView('home')
    setSelectedRestaurant(null)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-md mx-auto bg-surface min-h-screen relative">
        {currentView === 'home' && <HomeView onOpenRestaurant={openRestaurant} setView={setCurrentView} />}
        {currentView === 'search' && <SearchView onOpenRestaurant={openRestaurant} />}
        {currentView === 'favorites' && <FavoritesView onOpenRestaurant={openRestaurant} />}
        {currentView === 'profile' && <ProfileView />}
        {currentView === 'restaurant' && <RestaurantView restaurant={selectedRestaurant} onBack={closeRestaurant} />}
        {currentView === 'orders' && <OrdersView setView={setCurrentView} />}

        {currentView !== 'restaurant' && currentView !== 'orders' && (
          <BottomNav currentView={currentView} setView={setCurrentView} />
        )}
      </div>
    </div>
  )
}

function HomeView({ onOpenRestaurant, setView }: any) {
  const categories = [
    { icon: '🍕', label: 'Pizza' },
    { icon: '🍔', label: 'Burgers' },
    { icon: '🍜', label: 'Asian' },
    { icon: '🥗', label: 'Healthy' },
    { icon: '🍰', label: 'Dessert' },
    { icon: '☕', label: 'Cafe' },
  ]

  const featured = [
    { id: 1, name: 'The Garden Kitchen', image: '🥗', rating: 4.8, time: '20-30', category: 'Healthy Bowl', distance: '1.2 km', price: '$$' },
    { id: 2, name: 'Pizzeria Roma', image: '🍕', rating: 4.9, time: '15-25', category: 'Italian Pizza', distance: '0.8 km', price: '$' },
    { id: 3, name: 'Sushi Masters', image: '🍱', rating: 4.7, time: '30-40', category: 'Japanese Sushi', distance: '2.1 km', price: '$$$' },
  ]

  const nearby = [
    { id: 4, name: 'Burger Lab', image: '🍔', rating: 4.6, time: '10-20', category: 'American Burgers', distance: '0.5 km', price: '$$' },
    { id: 5, name: 'Taco Paradise', image: '🌮', rating: 4.8, time: '15-25', category: 'Mexican Tacos', distance: '1.0 km', price: '$' },
    { id: 6, name: 'Pasta House', image: '🍝', rating: 4.5, time: '25-35', category: 'Italian Pasta', distance: '1.8 km', price: '$$' },
  ]

  return (
    <div className="pb-24 safe-top safe-left safe-right">
      {/* Header */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm text-neutral-500 mb-1">Deliver to</p>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-display font-semibold text-secondary">Downtown, NYC</span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </div>
          </div>
          <button
            onClick={() => setView('orders')}
            className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center active:scale-95 transition-transform"
          >
            <Package className="w-5 h-5 text-secondary" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search restaurants, dishes..."
            className="w-full h-12 pl-12 pr-12 rounded-2xl bg-neutral-50 text-secondary placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/20"
            readOnly
            onClick={() => {}}
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-surface flex items-center justify-center shadow-card">
            <SlidersHorizontal className="w-4 h-4 text-secondary" />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 mb-6">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className="flex-shrink-0 flex flex-col items-center gap-2 active:scale-95 transition-transform"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 flex items-center justify-center text-2xl shadow-card">
                {cat.icon}
              </div>
              <span className="text-xs font-medium text-secondary">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured */}
      <div className="mb-6">
        <div className="px-4 mb-3 flex items-center justify-between">
          <h2 className="text-lg font-display font-bold text-secondary">Featured Today</h2>
          <button className="text-sm font-medium text-primary">See all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar px-4">
          {featured.map((restaurant) => (
            <button
              key={restaurant.id}
              onClick={() => onOpenRestaurant(restaurant)}
              className="flex-shrink-0 w-72 rounded-2xl overflow-hidden shadow-card bg-surface active:scale-98 transition-transform"
            >
              <div className="h-40 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-6xl relative">
                {restaurant.image}
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/90 backdrop-blur-sm flex items-center justify-center">
                  <Heart className="w-4 h-4 text-secondary" />
                </button>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-display font-semibold text-secondary mb-1">{restaurant.name}</h3>
                    <p className="text-sm text-neutral-500">{restaurant.category}</p>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-neutral-50">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span className="text-sm font-semibold text-secondary">{restaurant.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {restaurant.time} min
                  </span>
                  <span>•</span>
                  <span>{restaurant.distance}</span>
                  <span>•</span>
                  <span>{restaurant.price}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Nearby */}
      <div>
        <div className="px-4 mb-3">
          <h2 className="text-lg font-display font-bold text-secondary">Nearby Restaurants</h2>
        </div>
        <div className="px-4 space-y-3">
          {nearby.map((restaurant) => (
            <button
              key={restaurant.id}
              onClick={() => onOpenRestaurant(restaurant)}
              className="w-full flex gap-3 rounded-2xl overflow-hidden shadow-card bg-surface p-3 active:scale-98 transition-transform"
            >
              <div className="w-20 h-20 flex-shrink-0 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-3xl">
                {restaurant.image}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-display font-semibold text-secondary">{restaurant.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span className="text-sm font-semibold text-secondary">{restaurant.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-neutral-500 mb-2">{restaurant.category}</p>
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {restaurant.time} min
                  </span>
                  <span>•</span>
                  <span>{restaurant.distance}</span>
                  <span>•</span>
                  <span>{restaurant.price}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function SearchView({ onOpenRestaurant }: any) {
  const recentSearches = ['Pizza', 'Sushi', 'Burger', 'Pasta']
  const trending = ['Ramen', 'Tacos', 'Bubble Tea', 'Poke Bowl']

  return (
    <div className="pb-24 safe-top safe-left safe-right">
      <div className="px-4 pt-4 pb-3">
        <h1 className="text-2xl font-display font-bold text-secondary mb-4">Search</h1>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="What are you craving?"
            className="w-full h-12 pl-12 pr-4 rounded-2xl bg-neutral-50 text-secondary placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary/20"
            autoFocus
          />
        </div>

        {/* Recent Searches */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-secondary mb-3">Recent Searches</h2>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term, idx) => (
              <button
                key={idx}
                className="px-4 py-2 rounded-xl bg-neutral-50 text-sm font-medium text-secondary active:scale-95 transition-transform"
              >
                <Clock className="w-3 h-3 inline mr-2 text-neutral-400" />
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Trending */}
        <div>
          <h2 className="text-sm font-semibold text-secondary mb-3">Trending Now</h2>
          <div className="space-y-2">
            {trending.map((term, idx) => (
              <button
                key={idx}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-neutral-50 active:scale-98 transition-transform"
              >
                <span className="text-sm font-medium text-secondary">{term}</span>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function FavoritesView({ onOpenRestaurant }: any) {
  const favorites = [
    { id: 1, name: 'The Garden Kitchen', image: '🥗', rating: 4.8, time: '20-30', category: 'Healthy Bowl', distance: '1.2 km', price: '$$' },
    { id: 2, name: 'Pizzeria Roma', image: '🍕', rating: 4.9, time: '15-25', category: 'Italian Pizza', distance: '0.8 km', price: '$' },
    { id: 5, name: 'Taco Paradise', image: '🌮', rating: 4.8, time: '15-25', category: 'Mexican Tacos', distance: '1.0 km', price: '$' },
  ]

  return (
    <div className="pb-24 safe-top safe-left safe-right">
      <div className="px-4 pt-4 pb-3">
        <h1 className="text-2xl font-display font-bold text-secondary mb-6">Favorites</h1>

        <div className="space-y-3">
          {favorites.map((restaurant) => (
            <button
              key={restaurant.id}
              onClick={() => onOpenRestaurant(restaurant)}
              className="w-full flex gap-3 rounded-2xl overflow-hidden shadow-card bg-surface p-3 active:scale-98 transition-transform"
            >
              <div className="w-20 h-20 flex-shrink-0 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-3xl">
                {restaurant.image}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-display font-semibold text-secondary">{restaurant.name}</h3>
                  <Heart className="w-5 h-5 fill-primary text-primary" />
                </div>
                <p className="text-sm text-neutral-500 mb-2">{restaurant.category}</p>
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-primary text-primary" />
                    <span className="font-semibold text-secondary">{restaurant.rating}</span>
                  </div>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {restaurant.time} min
                  </span>
                  <span>•</span>
                  <span>{restaurant.distance}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProfileView() {
  const menuItems = [
    { icon: User, label: 'Account Settings', badge: null },
    { icon: MapPin, label: 'Saved Addresses', badge: '3' },
    { icon: Heart, label: 'Favorite Restaurants', badge: '12' },
    { icon: Package, label: 'Order History', badge: null },
  ]

  return (
    <div className="pb-24 safe-top safe-left safe-right">
      <div className="px-4 pt-4 pb-3">
        <h1 className="text-2xl font-display font-bold text-secondary mb-6">Profile</h1>

        {/* Profile Card */}
        <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 p-6 mb-6 shadow-card">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl">
              👤
            </div>
            <div>
              <h2 className="text-lg font-display font-bold text-secondary">Alex Johnson</h2>
              <p className="text-sm text-neutral-500">alex@example.com</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200/50">
            <div className="text-center">
              <p className="text-xl font-display font-bold text-secondary">47</p>
              <p className="text-xs text-neutral-500">Orders</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-display font-bold text-secondary">12</p>
              <p className="text-xs text-neutral-500">Favorites</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-display font-bold text-secondary">24</p>
              <p className="text-xs text-neutral-500">Reviews</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              className="w-full flex items-center justify-between px-4 py-4 rounded-xl bg-neutral-50 active:scale-98 transition-transform"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-secondary" />
                <span className="text-sm font-medium text-secondary">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && (
                  <span className="px-2 py-1 rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function RestaurantView({ restaurant, onBack }: any) {
  const menuItems = [
    { id: 1, name: 'Signature Bowl', price: 14.99, desc: 'Fresh greens, quinoa, avocado', image: '🥗', popular: true },
    { id: 2, name: 'Protein Power', price: 16.99, desc: 'Grilled chicken, brown rice, veggies', image: '🍗' },
    { id: 3, name: 'Mediterranean Mix', price: 15.99, desc: 'Falafel, hummus, tabbouleh', image: '🥙' },
    { id: 4, name: 'Berry Smoothie', price: 7.99, desc: 'Mixed berries, banana, yogurt', image: '🥤' },
  ]

  return (
    <div className="safe-top safe-left safe-right">
      {/* Hero */}
      <div className="relative h-64 bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-8xl">
        {restaurant.image}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-surface/90 backdrop-blur-sm flex items-center justify-center shadow-medium active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-secondary" />
        </button>
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface/90 backdrop-blur-sm flex items-center justify-center shadow-medium active:scale-95 transition-transform">
          <Heart className="w-5 h-5 text-secondary" />
        </button>
      </div>

      {/* Info */}
      <div className="px-4 py-4 bg-surface rounded-t-3xl -mt-6 relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h1 className="text-2xl font-display font-bold text-secondary mb-1">{restaurant.name}</h1>
            <p className="text-sm text-neutral-500">{restaurant.category}</p>
          </div>
          <div className="flex items-center gap-1 px-3 py-2 rounded-xl bg-neutral-50">
            <Star className="w-4 h-4 fill-primary text-primary" />
            <span className="font-display font-bold text-secondary">{restaurant.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-neutral-500 mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {restaurant.time} min
          </span>
          <span>•</span>
          <span>{restaurant.distance}</span>
          <span>•</span>
          <span>{restaurant.price}</span>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 mb-6">
          <button className="flex-1 h-12 rounded-xl bg-primary text-surface font-semibold active:scale-95 transition-transform">
            Order Now
          </button>
          <button className="h-12 px-4 rounded-xl bg-neutral-50 text-secondary font-semibold active:scale-95 transition-transform">
            Book Table
          </button>
        </div>

        {/* Menu */}
        <h2 className="text-lg font-display font-bold text-secondary mb-4">Menu</h2>
        <div className="space-y-3 pb-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className="w-full flex gap-3 p-3 rounded-xl bg-neutral-50 active:scale-98 transition-transform"
            >
              <div className="w-20 h-20 flex-shrink-0 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-3xl">
                {item.image}
              </div>
              <div className="flex-1 text-left">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-display font-semibold text-secondary">{item.name}</h3>
                  {item.popular && (
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 text-xs font-semibold text-primary">
                      Popular
                    </span>
                  )}
                </div>
                <p className="text-sm text-neutral-500 mb-2">{item.desc}</p>
                <p className="text-lg font-display font-bold text-primary">${item.price}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function OrdersView({ setView }: any) {
  const activeOrder = {
    id: '12345',
    restaurant: 'The Garden Kitchen',
    items: 2,
    total: 31.98,
    status: 'preparing',
    eta: '15-20 min',
    image: '🥗'
  }

  const pastOrders = [
    { id: '12344', restaurant: 'Pizzeria Roma', date: 'Yesterday', total: 24.99, image: '🍕' },
    { id: '12343', restaurant: 'Sushi Masters', date: 'Nov 1', total: 45.50, image: '🍱' },
    { id: '12342', restaurant: 'Burger Lab', date: 'Oct 30', total: 18.99, image: '🍔' },
  ]

  return (
    <div className="safe-top safe-left safe-right pb-6">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-center gap-3">
        <button
          onClick={() => setView('home')}
          className="w-10 h-10 rounded-full bg-neutral-50 flex items-center justify-center active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-secondary" />
        </button>
        <h1 className="text-2xl font-display font-bold text-secondary">Orders</h1>
      </div>

      <div className="px-4">
        {/* Active Order */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-secondary mb-3">Active Order</h2>
          <div className="rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 p-4 shadow-card">
            <div className="flex gap-3 mb-4">
              <div className="w-16 h-16 flex-shrink-0 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-3xl">
                {activeOrder.image}
              </div>
              <div className="flex-1">
                <h3 className="font-display font-semibold text-secondary mb-1">{activeOrder.restaurant}</h3>
                <p className="text-sm text-neutral-500 mb-2">{activeOrder.items} items • ${activeOrder.total}</p>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-primary rounded-full"></div>
                  </div>
                  <span className="text-xs font-medium text-primary">{activeOrder.eta}</span>
                </div>
              </div>
            </div>
            <div className="pt-3 border-t border-neutral-200/50 flex items-center justify-between">
              <span className="text-sm font-medium text-secondary">Order #{activeOrder.id}</span>
              <button className="px-4 py-2 rounded-xl bg-primary text-surface text-sm font-semibold active:scale-95 transition-transform">
                Track Order
              </button>
            </div>
          </div>
        </div>

        {/* Past Orders */}
        <div>
          <h2 className="text-sm font-semibold text-secondary mb-3">Past Orders</h2>
          <div className="space-y-2">
            {pastOrders.map((order) => (
              <button
                key={order.id}
                className="w-full flex gap-3 p-3 rounded-xl bg-neutral-50 active:scale-98 transition-transform"
              >
                <div className="w-14 h-14 flex-shrink-0 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center text-2xl">
                  {order.image}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-display font-semibold text-secondary mb-1">{order.restaurant}</h3>
                  <p className="text-sm text-neutral-500">{order.date} • ${order.total}</p>
                </div>
                <div className="flex items-center">
                  <ChevronRight className="w-5 h-5 text-neutral-400" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function BottomNav({ currentView, setView }: any) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'favorites', icon: Heart, label: 'Favorites' },
    { id: 'profile', icon: User, label: 'Profile' },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface border-t border-neutral-200 safe-bottom">
      <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const isActive = currentView === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setView(tab.id as View)}
              className="flex flex-col items-center justify-center gap-1 min-w-[60px] active:scale-95 transition-transform"
            >
              <tab.icon
                className={`w-6 h-6 ${isActive ? 'text-primary' : 'text-neutral-400'}`}
                fill={isActive ? 'currentColor' : 'none'}
              />
              <span className={`text-xs font-medium ${isActive ? 'text-primary' : 'text-neutral-400'}`}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
