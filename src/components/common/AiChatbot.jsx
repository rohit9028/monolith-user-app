import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Bot,
  X,
  Send,
  Mic,
  MicOff,
  ShoppingBag,
  Star,
  ArrowRight,
  RotateCcw,
  Package,
  Truck,
  Check,
  ChevronRight,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";

import { sendAiChatMessage } from "../../services/ai.service";
import { addItemToCart } from "../../redux/slices/cartSlice";
import { formatCurrency } from "../../utils/formatters";

const SUGGESTIONS = [
  "🎧 Show earphone deals",
  "📦 Where is order ORD-2026-000006?",
  "🎁 Gift ideas under ₹2,000",
  "⚡ Best selling products",
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: "bot",
    text: "Hello! I am **ShopGenie AI**, your personal shopping assistant. Ask me for product recommendations, price filters, or live order tracking!",
    products: [],
  },
];

const AiChatbot = () => {
  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [addingCartId, setAddingCartId] = useState(null);

  const chatEndRef = useRef(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, loading]);

  // Speech Recognition setup (Voice Search)
  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      toast.success("Listening... Speak your query now");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      toast.error("Could not capture speech. Please try typing.");
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSend = async (queryText = input) => {
    const textToSend = typeof queryText === "string" ? queryText.trim() : "";
    if (!textToSend || loading) return;

    const userMsg = { id: Date.now(), sender: "user", text: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const history = messages
        .filter((m) => m.text)
        .slice(-4)
        .map((m) => ({ role: m.sender === "user" ? "user" : "model", parts: [{ text: m.text }] }));

      const response = await sendAiChatMessage(textToSend, history);
      const data = response.data?.data || {};

      const botMsg = {
        id: Date.now() + 1,
        sender: "bot",
        text: data.text || "Here are the top matches I found for you:",
        products: data.products || [],
        orderInfo: data.orderInfo || null,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const fallbackText =
        err.response?.data?.data?.text ||
        "Hello! I am **ShopGenie AI**. I can help you find products, check prices, or track an active order!";
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: fallbackText,
          products: [],
          orderInfo: null,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    setAddingCartId(product._id);
    try {
      await dispatch(
        addItemToCart({
          productId: product._id,
          quantity: 1,
        })
      ).unwrap();
      toast.success(`${product.name} added to cart!`);
    } catch (err) {
      toast.error(err || "Failed to add product to cart");
    } finally {
      setAddingCartId(null);
    }
  };

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
    toast.success("Chat history cleared!");
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-4 rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-emerald-500 text-white shadow-2xl shadow-indigo-600/40 flex items-center gap-2 border border-white/20"
        >
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-900 animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-900" />

          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="font-bold text-sm hidden sm:inline font-display tracking-wide">ShopGenie AI</span>
        </motion.button>
      </div>

      {/* Interactive AI Chat Drawer Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[400px] h-[580px] bg-slate-950/95 backdrop-blur-xl border border-slate-800 rounded-3xl shadow-2xl flex flex-col z-50 overflow-hidden text-slate-100"
          >
            {/* Header */}
            <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-sm text-white font-display">ShopGenie AI</h4>
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      Active
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">Personal Shopping & Order Assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                  title="Clear Chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-none">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-600/20"
                        : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none shadow-sm"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {/* Render Live Order Tracking Card if present */}
                    {msg.orderInfo && (
                      <div className="mt-3 p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 text-xs">
                        <div className="flex items-center justify-between font-bold text-white">
                          <span className="flex items-center gap-1">
                            <Package className="w-4 h-4 text-indigo-400" /> #{msg.orderInfo.orderNumber}
                          </span>
                          <span className="text-emerald-400">{msg.orderInfo.status.toUpperCase()}</span>
                        </div>
                        <div className="text-slate-400 text-[11px] flex items-center justify-between">
                          <span>Courier: {msg.orderInfo.courier}</span>
                          <span>{msg.orderInfo.shipmentStatus}</span>
                        </div>
                        <Link
                          to={`/tracking/${msg.orderInfo.orderNumber}`}
                          onClick={() => setIsOpen(false)}
                          className="mt-2 block w-full text-center py-1.5 rounded-lg bg-indigo-600/20 text-indigo-300 font-semibold text-[11px] hover:bg-indigo-600 hover:text-white transition-colors"
                        >
                          View Interactive Map ➔
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* Render Product Suggestion Cards if present */}
                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-3 w-full space-y-2.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5 text-amber-400" /> Recommended Products ({msg.products.length})
                      </div>
                      <div className="grid grid-cols-1 gap-2">
                        {msg.products.map((prod) => (
                          <div
                            key={prod._id}
                            className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 flex items-center gap-3 hover:border-slate-700 transition-colors"
                          >
                            <img
                              src={prod.images?.[0]?.url || "https://placehold.co/100x100?text=Product"}
                              alt={prod.name}
                              className="w-12 h-12 rounded-lg object-cover bg-slate-950 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <Link
                                to={`/products/${prod._id}`}
                                onClick={() => setIsOpen(false)}
                                className="text-xs font-bold text-white hover:text-indigo-400 truncate block"
                              >
                                {prod.name}
                              </Link>
                              <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                                <span className="font-bold text-emerald-400 font-mono">
                                  {formatCurrency(prod.discountPrice || prod.price)}
                                </span>
                                {prod.rating > 0 && (
                                  <span className="text-amber-400 flex items-center gap-0.5">
                                    <Star className="w-3 h-3 fill-amber-400" /> {prod.rating}
                                  </span>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => handleAddToCart(prod)}
                              disabled={addingCartId === prod._id}
                              className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors shrink-0 disabled:opacity-50"
                              title="Add to Cart"
                            >
                              {addingCartId === prod._id ? (
                                <Check className="w-4 h-4" />
                              ) : (
                                <ShoppingBag className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-slate-400 text-xs py-2">
                  <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  <span>ShopGenie AI is thinking...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-4 py-2 bg-slate-900/60 border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              {SUGGESTIONS.map((sug, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(sug.replace(/^[^\w\s]+/, "").trim())}
                  className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-indigo-600 text-[11px] text-slate-300 hover:text-white transition-colors whitespace-nowrap border border-slate-700"
                >
                  {sug}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`p-2.5 rounded-xl transition-colors ${
                  isListening
                    ? "bg-rose-500 text-white animate-bounce"
                    : "bg-slate-800 text-slate-400 hover:text-white"
                }`}
                title="Voice Input"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask ShopGenie AI anything..."
                className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AiChatbot;
