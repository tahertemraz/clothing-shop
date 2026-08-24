"use client";

import React, { useState } from "react";
import { 
  Menu, 
  X, 
  Shirt, 
  Heart, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Edit3, 
  Lock, 
  Send, 
  Phone, 
  Camera, 
  UserCheck, 
  Sparkles,
  ShoppingBag
} from "lucide-react";

interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

interface Item {
  id: string;
  title: string;
  category: "Men" | "Women" | "Children";
  price: number;
  imageUrl: string;
  likes: number;
  comments: Comment[];
}

interface CustomerInquiry {
  id: string;
  customerName: string;
  message: string;
  date: string;
}

const INITIAL_ITEMS: Item[] = [
  {
    id: "1",
    title: "Classic Bespoke Navy Suit",
    category: "Men",
    price: 180,
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80",
    likes: 12,
    comments: [
      { id: "c1", author: "Customer", text: "Excellent tailoring quality!", createdAt: "2 hours ago" }
    ]
  },
  {
    id: "2",
    title: "Tailored Linen Summer Dress",
    category: "Women",
    price: 95,
    imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80",
    likes: 24,
    comments: []
  },
  {
    id: "3",
    title: "Custom Fit Junior Formal Set",
    category: "Children",
    price: 60,
    imageUrl: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=600&q=80",
    likes: 8,
    comments: []
  }
];

export default function StoreApp() {
  const [activeView, setActiveView] = useState<"home" | "customer" | "admin">("home");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [adminUsername, setAdminUsername] = useState<string>("");
  const [adminPassword, setAdminPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");

  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Men" | "Women" | "Children">("All");

  const [newItemTitle, setNewItemTitle] = useState("");
  const [newItemCategory, setNewItemCategory] = useState<"Men" | "Women" | "Children">("Men");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [newItemImageUrl, setNewItemImageUrl] = useState("");

  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState("");

  const [commentInputs, setCommentInputs] = useState<{ [key: string]: string }>({});

  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([
    { id: "inq-1", customerName: "Karim H.", message: "Do you have custom wool fabrics available for winter suits?", date: "Yesterday" }
  ]);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [inquirySent, setInquirySent] = useState(false);

  // ---> PUT YOUR WHATSAPP & INSTAGRAM DETAILS HERE <---
  const whatsappNumber = "96179090322"; // Example: Lebanese number format (country code + number, no '+' or spaces)
  const instagramUsername = "clothing_and_tailoring"; // Your Instagram handle

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUsername === "admin112" && adminPassword === "NM11TL") {
      setIsAdminLoggedIn(true);
      setAuthError("");
      setActiveView("admin");
    } else {
      setAuthError("Incorrect username or password. Please try again.");
    }
  };

  const handleLike = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, likes: item.likes + 1 } : item));
  };

  const handleAddComment = (itemId: string) => {
    const text = commentInputs[itemId];
    if (!text || !text.trim()) return;

    setItems(items.map(item => {
      if (item.id === itemId) {
        return {
          ...item,
          comments: [
            ...item.comments,
            { id: Date.now().toString(), author: "Customer", text: text.trim(), createdAt: "Just now" }
          ]
        };
      }
      return item;
    }));

    setCommentInputs({ ...commentInputs, [itemId]: "" });
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle || !newItemPrice || !newItemImageUrl) return;

    const newItem: Item = {
      id: Date.now().toString(),
      title: newItemTitle,
      category: newItemCategory,
      price: parseFloat(newItemPrice),
      imageUrl: newItemImageUrl,
      likes: 0,
      comments: []
    };

    setItems([newItem, ...items]);
    setNewItemTitle("");
    setNewItemPrice("");
    setNewItemImageUrl("");
  };

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleUpdatePrice = (id: string) => {
    if (!editPrice) return;
    setItems(items.map(item => item.id === id ? { ...item, price: parseFloat(editPrice) } : item));
    setEditingItemId(null);
    setEditPrice("");
  };

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryMsg.trim()) return;
    const newInq: CustomerInquiry = {
      id: Date.now().toString(),
      customerName: inquiryName,
      message: inquiryMsg,
      date: "Just now"
    };
    setInquiries([newInq, ...inquiries]);
    setInquiryName("");
    setInquiryMsg("");
    setInquirySent(true);
    setTimeout(() => setInquirySent(false), 4000);
  };

  const filteredItems = selectedCategory === "All" 
    ? items 
    : items.filter(i => i.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-600 selection:text-white">
      
      {/* 1. FIXED TOP BAR */}
      <header className="fixed top-0 left-0 w-full bg-slate-900/95 backdrop-blur-md text-white z-50 shadow-lg border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          
          {/* Left Menu Button */}
          <div className="relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-slate-800 transition flex items-center gap-2 text-amber-400"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              <span className="text-sm font-medium hidden sm:inline text-slate-200">Menu</span>
            </button>

            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute left-0 mt-2 w-56 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-2 z-50">
                <button 
                  onClick={() => { setActiveView("home"); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-800 text-slate-200 hover:text-amber-400 text-sm transition"
                >
                  🏛️ Home
                </button>
                <button 
                  onClick={() => { setActiveView("customer"); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-800 text-slate-200 hover:text-amber-400 text-sm transition"
                >
                  🛍️ Customer Catalog
                </button>
                <button 
                  onClick={() => { setActiveView("admin"); setIsMenuOpen(false); }}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-800 text-slate-200 hover:text-amber-400 text-sm transition"
                >
                  ⚙️ Admin Control Panel
                </button>
              </div>
            )}
          </div>

          {/* Center Title in Navbar */}
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">Tailoring & Couture</span>
          </div>

          {/* Right Logo Icon */}
          <div 
            onClick={() => setActiveView("home")}
            className="flex items-center gap-2 cursor-pointer bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700 hover:border-amber-500/50 transition"
          >
            <Shirt className="text-amber-400" size={18} />
            <span className="text-xs font-serif tracking-wider text-slate-200 hidden sm:inline">C&T</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow pt-24 pb-16 px-4 max-w-6xl mx-auto w-full">
        
        {/* VIEW 1: HOME PAGE */}
        {activeView === "home" && (
          <div className="flex flex-col items-center text-center space-y-12">
            
            {/* Branding Header */}
            <div className="space-y-4 max-w-2xl mt-4">
              <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-400 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-amber-500/20">
                <Sparkles size={14} /> Est. 20+ Years of Craftsmanship
              </div>
              
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
                Clothing and Tailoring
              </h1>
              
              <p className="text-2xl md:text-3xl font-serif text-amber-400 font-medium" dir="rtl">
                محلات ناجي تمراز وولده
              </p>
              
              <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full mt-2" />
              
              <p className="text-slate-300 text-sm md:text-base leading-relaxed pt-2">
                Bespoke tailoring, fine alterations, and curated ready-to-wear collections crafted for 
                <strong className="text-white"> Men, Women, and Children</strong> with over two decades of dedicated mastery.
              </p>
            </div>

            {/* Role Selection / Sign-in Card */}
            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-xl p-6 space-y-6 text-left">
              <h2 className="text-lg font-serif font-bold text-white border-b border-slate-800 pb-3 flex items-center justify-between">
                <span>Enter Store Portal</span>
                <Lock size={16} className="text-slate-400" />
              </h2>

              {/* Customer Access Button */}
              <div>
                <button
                  onClick={() => setActiveView("customer")}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 px-4 rounded-xl transition flex items-center justify-center gap-2 border border-slate-700 hover:border-amber-500/40"
                >
                  <ShoppingBag size={18} className="text-amber-400" />
                  <span>Browse as Customer</span>
                </button>
              </div>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-800"></div>
                <span className="flex-shrink mx-4 text-xs text-slate-500 uppercase tracking-wider font-semibold">Or Admin Login</span>
                <div className="flex-grow border-t border-slate-800"></div>
              </div>

              {/* Admin Form */}
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Username</label>
                  <input
                    type="text"
                    value={adminUsername}
                    onChange={(e) => setAdminUsername(e.target.value)}
                    placeholder="Enter admin username"
                    className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">Password</label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                {authError && (
                  <p className="text-xs text-rose-400 font-medium bg-rose-950/40 p-2.5 rounded-lg border border-rose-900/60">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2.5 px-4 rounded-xl text-sm transition flex items-center justify-center gap-2"
                >
                  <UserCheck size={16} />
                  <span>Sign In as Admin</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 2: CUSTOMER VIEW */}
        {activeView === "customer" && (
          <div className="space-y-10">
            
            {/* Heritage Banner */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-800 border-l-4 border-l-amber-500 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs text-amber-400 font-semibold tracking-wider uppercase">Legacy of Excellence</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold">Over 20+ Years in Custom Tailoring</h2>
                <p className="text-slate-400 text-sm max-w-xl">
                  Specialized tailoring and curated styles for Men, Women, and Children. Like items or leave your feedback below.
                </p>
              </div>
              <div className="flex gap-2">
                {(["All", "Men", "Women", "Children"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                      selectedCategory === cat 
                        ? "bg-amber-600 text-white" 
                        : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:border-slate-700 transition flex flex-col">
                  
                  {/* Image */}
                  <div className="relative h-64 bg-slate-950 overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover" 
                    />
                    <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm text-amber-400 text-xs px-2.5 py-1 rounded-full font-medium border border-slate-800">
                      {item.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif font-bold text-white text-lg">{item.title}</h3>
                        <span className="text-amber-400 font-bold text-lg">${item.price}</span>
                      </div>
                    </div>

                    {/* Interactions */}
                    <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
                      <button 
                        onClick={() => handleLike(item.id)}
                        className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-rose-400 transition"
                      >
                        <Heart size={18} className="text-rose-500 fill-rose-500/20" />
                        <span className="font-medium">{item.likes} Likes</span>
                      </button>

                      <div className="flex items-center gap-1.5 text-sm text-slate-400">
                        <MessageSquare size={16} />
                        <span>{item.comments.length} Comments</span>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="bg-slate-950 rounded-xl p-3 space-y-2 text-xs border border-slate-800">
                      <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1">
                        {item.comments.length === 0 ? (
                          <p className="text-slate-500 italic">No comments yet. Be the first!</p>
                        ) : (
                          item.comments.map((c) => (
                            <div key={c.id} className="bg-slate-900 p-2 rounded border border-slate-800">
                              <span className="font-semibold text-amber-400">{c.author}: </span>
                              <span className="text-slate-300">{c.text}</span>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Comment Input */}
                      <div className="flex gap-2 pt-1">
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={commentInputs[item.id] || ""}
                          onChange={(e) => setCommentInputs({ ...commentInputs, [item.id]: e.target.value })}
                          className="flex-grow px-2.5 py-1.5 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                        />
                        <button
                          onClick={() => handleAddComment(item.id)}
                          className="bg-amber-600 text-white px-3 py-1.5 rounded-lg hover:bg-amber-500 transition"
                        >
                          <Send size={12} />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Direct Inquiry Form */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg max-w-xl mx-auto space-y-4">
              <h3 className="text-lg font-serif font-bold text-white">Send us a Custom Request / Question</h3>
              <form onSubmit={handleSendInquiry} className="space-y-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={inquiryName}
                  onChange={(e) => setInquiryName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                  required
                />
                <textarea
                  rows={3}
                  placeholder="Write your custom measurement or tailoring inquiry here..."
                  value={inquiryMsg}
                  onChange={(e) => setInquiryMsg(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2 px-4 rounded-lg text-sm transition flex items-center justify-center gap-2"
                >
                  <Send size={14} /> Send Inquiry to Shop
                </button>
                {inquirySent && (
                  <p className="text-xs text-emerald-400 font-medium text-center">Thank you! Your message has been sent to the shop owner.</p>
                )}
              </form>
            </div>

          </div>
        )}

        {/* VIEW 3: ADMIN VIEW */}
        {activeView === "admin" && (
          <div className="space-y-8">
            {!isAdminLoggedIn ? (
              <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
                <Lock size={36} className="mx-auto text-amber-500" />
                <h2 className="text-xl font-serif font-bold text-white">Admin Login Required</h2>
                <p className="text-slate-400 text-sm">Please sign in from the Home page using your admin credentials.</p>
                <button 
                  onClick={() => setActiveView("home")}
                  className="bg-amber-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-amber-500"
                >
                  Go to Login
                </button>
              </div>
            ) : (
              <>
                {/* Admin Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900 border border-slate-800 text-white p-6 rounded-2xl">
                  <div>
                    <h2 className="text-2xl font-serif font-bold">Admin Management Dashboard</h2>
                    <p className="text-xs text-amber-400">Authenticated as: admin112</p>
                  </div>
                  <button 
                    onClick={() => { setIsAdminLoggedIn(false); setActiveView("home"); }}
                    className="bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-semibold transition"
                  >
                    Sign Out
                  </button>
                </div>

                {/* Add New Item Form */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
                  <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
                    <Plus size={18} className="text-amber-400" /> Add New Clothes Item
                  </h3>
                  
                  <form onSubmit={handleAddItem} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Item Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Italian Wool Blazer"
                        value={newItemTitle}
                        onChange={(e) => setNewItemTitle(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                      <select
                        value={newItemCategory}
                        onChange={(e) => setNewItemCategory(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                      >
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Children">Children</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Price ($ USD)</label>
                      <input
                        type="number"
                        placeholder="e.g. 120"
                        value={newItemPrice}
                        onChange={(e) => setNewItemPrice(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Image URL</label>
                      <input
                        type="url"
                        placeholder="Paste image web link"
                        value={newItemImageUrl}
                        onChange={(e) => setNewItemImageUrl(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white focus:outline-none focus:border-amber-500"
                        required
                      />
                    </div>

                    <div className="md:col-span-2 pt-2">
                      <button
                        type="submit"
                        className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium py-2.5 rounded-lg transition"
                      >
                        Publish Item to Catalog
                      </button>
                    </div>
                  </form>
                </div>

                {/* Inventory Manager */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
                  <h3 className="text-lg font-serif font-bold text-white">Current Items in Store ({items.length})</h3>
                  
                  <div className="divide-y divide-slate-800">
                    {items.map((item) => (
                      <div key={item.id} className="py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <img src={item.imageUrl} alt={item.title} className="w-12 h-12 object-cover rounded-lg border border-slate-800" />
                          <div>
                            <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                            <span className="text-xs text-slate-400">{item.category} • {item.likes} Likes • {item.comments.length} Comments</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                          {editingItemId === item.id ? (
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                placeholder="New $"
                                value={editPrice}
                                onChange={(e) => setEditPrice(e.target.value)}
                                className="w-20 px-2 py-1 text-xs bg-slate-950 border border-slate-700 text-white rounded"
                              />
                              <button
                                onClick={() => handleUpdatePrice(item.id)}
                                className="bg-emerald-600 text-white text-xs px-2.5 py-1 rounded hover:bg-emerald-700"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingItemId(null)}
                                className="bg-slate-700 text-white text-xs px-2 py-1 rounded"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <span className="font-bold text-amber-400 text-sm">${item.price}</span>
                          )}

                          <button
                            onClick={() => { setEditingItemId(item.id); setEditPrice(item.price.toString()); }}
                            className="p-1.5 text-slate-400 hover:text-amber-400 transition"
                            title="Edit Price"
                          >
                            <Edit3 size={16} />
                          </button>

                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-400 transition"
                            title="Delete Item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Received Customer Inquiries / Messages */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
                  <h3 className="text-lg font-serif font-bold text-white">Received Customer Messages ({inquiries.length})</h3>
                  {inquiries.length === 0 ? (
                    <p className="text-xs text-slate-500">No customer messages received yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-1 text-sm">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-amber-400">{inq.customerName}</span>
                            <span className="text-slate-500">{inq.date}</span>
                          </div>
                          <p className="text-slate-300 text-xs">{inq.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

      </main>

      {/* 4. FOOTER WITH WHATSAPP & INSTAGRAM LINKS */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 py-8 px-4 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          <div>
            <h4 className="font-serif font-bold text-white text-base">Clothing and Tailoring</h4>
            <p className="text-xs text-amber-400 font-serif" dir="rtl">محلات ناجي تمراز وولده</p>
            <p className="text-xs text-slate-400 mt-1">Specialized in Bespoke Tailoring & Alterations</p>
          </div>

          {/* Social Contact Buttons */}
          <div className="flex items-center gap-4">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-md transition"
            >
              <Phone size={16} />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={`https://instagram.com/${instagramUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-md transition"
            >
              <Camera size={16} />
              <span>Instagram Page</span>
            </a>
          </div>

          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} All Rights Reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}