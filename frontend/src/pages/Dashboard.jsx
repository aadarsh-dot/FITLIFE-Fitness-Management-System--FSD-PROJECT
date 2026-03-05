import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Layout from '../components/layout/Layout';
import { Dumbbell, Flame, TrendingUp, Calendar, Edit2, Check, Ruler, Utensils, Plus, Trash2, RotateCcw, MessageSquare, Send, ChevronDown } from 'lucide-react';
import { wholeFoods } from '../data/mockData';

const StatCard = ({ icon: Icon, label, value, subtext, color, isEditing, onUpdate, name, unit = '', emptyLabel }) => {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const isEmpty = value === 0;

  return (
    <div className="card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{
          padding: '12px',
          borderRadius: '50%',
          backgroundColor: 'var(--bg-secondary)',
          color: color
        }}>
          <Icon size={24} />
        </div>
        {subtext && !isEmpty && <span style={{ fontSize: '12px', color: 'var(--secondary)', fontWeight: '600' }}>{subtext}</span>}
      </div>
      <div style={{ marginTop: '16px' }}>
        {isEditing ? (
          <input
            type="number"
            value={localValue}
            onChange={(e) => {
              setLocalValue(e.target.value);
              onUpdate(name, Number(e.target.value));
            }}
            className="input-field"
            style={{ padding: '8px', fontSize: '20px', fontWeight: '800', width: '100%' }}
            autoFocus
            placeholder={emptyLabel}
          />
        ) : (
          isEmpty && emptyLabel ? (
            <span style={{ fontSize: '24px', fontWeight: '600', color: 'var(--text-light)' }}>
              {emptyLabel}
            </span>
          ) : (
            <span style={{ fontSize: '32px', fontWeight: '800', color: 'var(--text-primary)' }}>
              {value} {unit}
            </span>
          )
        )}
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>{label}</p>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user, stats, updateStats, resetStats } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [bmi, setBmi] = useState(null);
  const [suggestion, setSuggestion] = useState('');

  // Smart Meal Tracking State
  const [nutritionTab, setNutritionTab] = useState('weight'); // 'weight' or 'count'
  const [meals, setMeals] = useState([]);
  const [selectedFoodName, setSelectedFoodName] = useState('');
  const [amount, setAmount] = useState(''); // in grams or units
  const [calculatedMacros, setCalculatedMacros] = useState(null);

  // Trainer Support State
  const [messages, setMessages] = useState([]);
  const [messageSubject, setMessageSubject] = useState('');
  const [messageText, setMessageText] = useState('');
  const [showMessageForm, setShowMessageForm] = useState(false);

  // Load meals from backend when component mounts
  useEffect(() => {
    if (user?._id) {
      const fetchMeals = async () => {
        try {
          const res = await fetch(`/api/my-progress/${user._id}`);
          if (res.ok) {
            const data = await res.json();
            setMeals(data.meals || []);
          }
        } catch (err) {
          console.error('Failed to load meals:', err);
        }
      };
      fetchMeals();

      // Load messages
      const fetchMessages = async () => {
        try {
          const res = await fetch(`/api/messages/${user._id}`);
          if (res.ok) {
            const data = await res.json();
            setMessages(data);
          }
        } catch (err) {
          console.error('Failed to load messages:', err);
        }
      };
      fetchMessages();
    }
  }, [user]);

  useEffect(() => {
    if (stats.weight && stats.height) {
      const heightInMeters = stats.height / 100;
      const bmiValue = (stats.weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      if (bmiValue < 18.5) setSuggestion('Focus on Muscle Gain & Surplus Calories');
      else if (bmiValue >= 18.5 && bmiValue < 25) setSuggestion('Maintain & Tone Up');
      else if (bmiValue >= 25 && bmiValue < 30) setSuggestion('Focus on Weight Loss & Cardio');
      else setSuggestion('Consult a trainer for specialized weight loss plan');
    } else {
      setBmi(null);
      setSuggestion('');
    }
  }, [stats.weight, stats.height]);

  // Recalculate macros when food or amount changes
  useEffect(() => {
    if (selectedFoodName && amount) {
      // Find food case-insensitively or exact match
      const food = wholeFoods.find(f => f.name.toLowerCase() === selectedFoodName.toLowerCase());

      if (food) {
        let multiplier = 1;

        // Logic based on Active Tab
        if (nutritionTab === 'weight') {
          // Weighed mode: User enters grams. Database is per 100g.
          if (food.unit === '100g') {
            multiplier = amount / 100;
          } else {
            // Fallback if they select a 'counted' item in 'weighed' tab (though we will hide them)
            // Treat as 1 unit = 100g approx? Or just warn? 
            // For now, let's assume specific filtering avoids this, but safe fallback:
            multiplier = amount / 100;
          }
        } else {
          // Count mode: User enters Qty. Database is per 1 unit OR per 100g (if e.g. 1 banana approx 100g)
          // If food is '100g' based but accessed via Count tab, we might assume 1 unit = 100g standard serving?
          // Or strictly only allow 'unit' based foods here.
          // Let's assume standard unit multiplier.
          if (food.unit.includes('egg') || food.unit.includes('unit')) {
            multiplier = amount;
          } else {
            // If selecting 'Chicken' (100g) in Count mode, assume 1 serving = 100g
            multiplier = amount;
          }
        }

        setCalculatedMacros({
          calories: Math.round(food.calories * multiplier),
          protein: (food.protein * multiplier).toFixed(1),
          carbs: (food.carbs * multiplier).toFixed(1),
          fat: (food.fat * multiplier).toFixed(1),
          unit: nutritionTab === 'weight' ? 'g' : 'pcs'
        });
      } else {
        setCalculatedMacros(null);
      }
    } else {
      setCalculatedMacros(null);
    }
  }, [selectedFoodName, amount, nutritionTab]);

  const handleStatUpdate = (key, value) => {
    updateStats({ [key]: value });
  };

  const handleClearStats = () => {
    if (window.confirm('Are you sure you want to clear all stats for the next usage? This cannot be undone.')) {
      resetStats();
      // Also clear local meals state
      setMeals([]);
      updateStats({ calories: 0 }); // resetStats already does this but doing it to be safe or sync
    }
  };

  const addMeal = async () => {
    if (selectedFoodName && calculatedMacros) {
      const newMealItem = {
        id: Date.now().toString(),
        name: selectedFoodName,
        amount: parseFloat(amount),
        ...calculatedMacros
      };

      try {
        // Save to backend
        const res = await fetch(`/api/my-progress/${user._id}/meals`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newMealItem),
        });

        if (res.ok) {
          setMeals([...meals, newMealItem]);
          // Update global calorie stats
          updateStats({ calories: stats.calories + newMealItem.calories });

          // Reset
          setAmount('');
          setSelectedFoodName('');
          setCalculatedMacros(null);
        } else {
          alert('Failed to save meal to backend');
        }
      } catch (err) {
        console.error('Failed to add meal:', err);
        alert('Failed to add meal');
      }
    }
  };

  const removeMeal = async (id, cals) => {
    try {
      const res = await fetch(`/api/my-progress/${user._id}/meals/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setMeals(meals.filter(m => m.id !== id));
        updateStats({ calories: stats.calories - cals });
      } else {
        alert('Failed to remove meal');
      }
    } catch (err) {
      console.error('Failed to remove meal:', err);
      alert('Failed to remove meal');
    }
  };

  // Feedback System State
  const [feedback, setFeedback] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFeedbackSubmit = async () => {
    if (!feedback.trim() || !user?._id) return;
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user._id, userName: user.name, text: feedback }),
      });
      setFeedback('');
      setIsSubmitted(true);
    } catch (err) {
      console.error('Failed to submit feedback:', err);
    }
  };

  // Trainer Support Handler
  const handleSendMessage = async () => {
    if (!messageSubject.trim() || !messageText.trim() || !user?._id) return;
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user._id,
          userName: user.name,
          subject: messageSubject,
          message: messageText,
          recipient: 'admin'
        }),
      });
      if (res.ok) {
        const newMessage = await res.json();
        setMessages([newMessage, ...messages]);
        setMessageSubject('');
        setMessageText('');
        setShowMessageForm(false);
      }
    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  return (
    <Layout>
      <div style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>Hello, {user?.name} 👋</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} />
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', marginTop: '4px' }}>
            {suggestion ? `Suggestion: ${suggestion}` : "Ready to crush your goals today?"}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={handleClearStats}
            className="btn"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: '#E71D36',
              border: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              fontWeight: 600
            }}
          >
            <RotateCcw size={18} style={{ marginRight: '8px' }} /> Clear Stats
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={isEditing ? "btn btn-primary" : "btn btn-outline"}
          >
            {isEditing ? <><Check size={18} style={{ marginRight: '8px' }} /> Done</> : <><Edit2 size={18} style={{ marginRight: '8px' }} /> Edit Stats</>}
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '24px',
        marginBottom: '40px'
      }}>
        <StatCard icon={Dumbbell} label="Workouts Done" value={stats.workouts} subtext="Lifetime" color="#A5C89E" name="workouts" isEditing={isEditing} onUpdate={handleStatUpdate} emptyLabel="0 Workouts" />
        <StatCard icon={Flame} label="Calories Burned" value={stats.calories} subtext="Total" color="#AEB877" name="calories" isEditing={isEditing} onUpdate={handleStatUpdate} emptyLabel="0 kcal" />
        <StatCard icon={TrendingUp} label="Current Weight" value={stats.weight} unit="kg" subtext={bmi ? `BMI: ${bmi}` : ''} color="#6a9c62" name="weight" isEditing={isEditing} onUpdate={handleStatUpdate} emptyLabel="Set Weight" />
        <StatCard icon={Ruler} label="Height" value={stats.height} unit="cm" subtext="For BMI" color="#D8E983" name="height" isEditing={isEditing} onUpdate={handleStatUpdate} emptyLabel="Set Height" />
        <StatCard icon={Calendar} label="Day Streak" value={stats.streak} subtext="Keep it up!" color="#8fa890" name="streak" isEditing={isEditing} onUpdate={handleStatUpdate} emptyLabel="No Streak" />
      </div>

      {/* Smart Nutrition Corner */}
      <div style={{ marginBottom: '56px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Smart Nutrition Tracker 🍎</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1.5fr) 1fr', gap: '32px' }}>

          {/* Detailed Calculator */}
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Utensils size={20} /> Add Meal
            </h3>

            {/* Type Tabs */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <button
                onClick={() => { setNutritionTab('weight'); setSelectedFoodName(''); setAmount(''); }}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '20px',
                  border: 'none',
                  backgroundColor: nutritionTab === 'weight' ? 'var(--primary)' : 'var(--bg-secondary)',
                  color: nutritionTab === 'weight' ? 'white' : 'var(--text-secondary)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                ⚖️ Weighed (g)
              </button>
              <button
                onClick={() => { setNutritionTab('count'); setSelectedFoodName(''); setAmount(''); }}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '20px',
                  border: 'none',
                  backgroundColor: nutritionTab === 'count' ? 'var(--primary)' : 'var(--bg-secondary)',
                  color: nutritionTab === 'count' ? 'white' : 'var(--text-secondary)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                🔢 Counted (pcs)
              </button>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
              <div style={{ flex: 2 }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  {nutritionTab === 'weight' ? 'Food (e.g. Rice, Oats)' : 'Food (e.g. Eggs, Bananas)'}
                </label>
                <input
                  type="text"
                  list="food-list"
                  className="input-field"
                  value={selectedFoodName}
                  onChange={(e) => setSelectedFoodName(e.target.value)}
                  placeholder="Search..."
                />
                <datalist id="food-list">
                  {wholeFoods.filter(f => nutritionTab === 'weight' ? f.unit === '100g' : f.unit !== '100g').map(f => (
                    <option key={f.name} value={f.name} />
                  ))}
                </datalist>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  {nutritionTab === 'weight' ? 'Grams' : 'Qty'}
                </label>
                <input
                  type="number"
                  placeholder={nutritionTab === 'weight' ? "e.g. 100" : "e.g. 2"}
                  className="input-field"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            {/* Calculated Preview */}
            {calculatedMacros && (
              <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontWeight: '600' }}>Estimated Macros:</span>
                  <span style={{ fontWeight: '800', color: 'var(--primary)' }}>{calculatedMacros.calories} kcal</span>
                </div>
                <div style={{ display: 'flex', gap: '16px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                  <span>P: {calculatedMacros.protein}g</span>
                  <span>C: {calculatedMacros.carbs}g</span>
                  <span>F: {calculatedMacros.fat}g</span>
                </div>
              </div>
            )}

            <button
              className="btn btn-primary"
              onClick={addMeal}
              style={{ width: '100%' }}
              disabled={!calculatedMacros}
            >
              <Plus size={20} style={{ marginRight: '8px' }} /> Add to Log
            </button>
          </div>

          {/* Today's Log */}
          <div className="card" style={{ padding: '24px', maxHeight: '500px', overflowY: 'auto' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Today's Log</h3>

            {meals.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-light)' }}>
                No meals tracked yet today.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {meals.map(meal => (
                  <div key={meal.id} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontWeight: '600' }}>{meal.name}</span>
                      <button onClick={() => removeMeal(meal.id, meal.calories)} style={{ color: 'var(--text-light)', padding: '4px' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                      Amount: {meal.amount}{meal.unit.includes('g') ? 'g' : (meal.unit.includes('egg') ? ' eggs' : '')}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', fontSize: '13px' }}>
                      <span style={{ color: 'var(--secondary)', fontWeight: '600' }}>{meal.calories} kcal</span>
                      <span style={{ color: 'var(--text-light)' }}>P: {meal.protein}g C: {meal.carbs}g F: {meal.fat}g</span>
                    </div>
                  </div>
                ))}

                <div style={{ paddingTop: '16px', marginTop: '8px', borderTop: '2px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', fontWeight: '700' }}>
                  <span>Total</span>
                  <span>{meals.reduce((acc, curr) => acc + curr.calories, 0)} kcal</span>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Review & Feedback Section */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Review &amp; Feedback</h2>
        <div className="card" style={{ padding: '32px', maxWidth: '600px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquare size={20} /> Share Your Experience
          </h3>

          {isSubmitted ? (
            <div style={{ textAlign: 'center', padding: '32px 16px' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
              <h4 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px', color: 'var(--primary)' }}>Thank You!</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6' }}>
                Your feedback has been saved. We appreciate your time and will use it to improve FitLife.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn btn-outline"
                style={{ marginTop: '20px' }}
              >
                Submit Another Review
              </button>
            </div>
          ) : (
            <div>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your thoughts, suggestions, or experience..."
                className="input-field"
                style={{ width: '100%', minHeight: '120px', padding: '12px', resize: 'vertical', marginBottom: '16px' }}
              />
              <button
                onClick={handleFeedbackSubmit}
                className="btn btn-primary"
                style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
                disabled={!feedback.trim()}
              >
                Submit Review
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Reminders Section (RS7) */}
      <div style={{ marginTop: '48px', marginBottom: '48px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px' }}>Today's Reminders</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          <div className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid #A5C89E' }}>
            <div style={{ padding: '12px', background: 'rgba(165, 200, 158, 0.15)', borderRadius: '50%', color: '#6a9c62' }}>
              <Dumbbell size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Evening Workout</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Muscle Builder Pro at 6:00 PM</p>
            </div>
          </div>
          <div className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid #D8E983' }}>
            <div style={{ padding: '12px', background: 'rgba(216, 233, 131, 0.25)', borderRadius: '50%', color: '#AEB877' }}>
              <Utensils size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Log Dinner</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Track your protein intake</p>
            </div>
          </div>
          <div className="card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '16px', borderLeft: '4px solid #AEB877' }}>
            <div style={{ padding: '12px', background: 'rgba(174, 184, 119, 0.15)', borderRadius: '50%', color: '#AEB877' }}>
              <TrendingUp size={24} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Weigh In</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Update your weekly progress</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trainer Support & Chat Section */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Trainer Support & Chat 💬</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          {/* Send Message Form */}
          <div className="card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Send size={20} /> Send Message
            </h3>

            {showMessageForm ? (
              <div>
                <input
                  type="text"
                  placeholder="Subject (e.g. Form Check, Diet Advice)"
                  className="input-field"
                  value={messageSubject}
                  onChange={(e) => setMessageSubject(e.target.value)}
                  style={{ marginBottom: '16px' }}
                />
                <textarea
                  placeholder="Your question or message..."
                  className="input-field"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  style={{ width: '100%', minHeight: '100px', padding: '12px', resize: 'vertical', marginBottom: '16px' }}
                />
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    className="btn btn-primary"
                    onClick={handleSendMessage}
                    disabled={!messageSubject.trim() || !messageText.trim()}
                    style={{ flex: 1 }}
                  >
                    Send
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() => setShowMessageForm(false)}
                    style={{ flex: 1 }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => setShowMessageForm(true)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                <Plus size={20} /> New Message
              </button>
            )}
          </div>

          {/* Messages / Inbox List */}
          <div className="card" style={{ padding: '24px', maxHeight: '500px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Inbox & Sent</h3>
            {messages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-light)' }}>
                No messages yet. Send your first question!
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                {/* 1. Trainer Replies (Inbox) */}
                {messages.some(msg => msg.reply) && (
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Trainer Replies</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {messages.map((msg) => msg.reply && (
                        <div key={msg._id} style={{ border: '1px solid var(--border-light)', borderRadius: '8px', padding: '16px', backgroundColor: 'var(--bg-secondary)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <span style={{ fontWeight: '700', fontSize: '15px', color: 'var(--primary)' }}>{msg.subject}</span>
                            <span style={{ fontSize: '11px', color: '#2e7d32', backgroundColor: '#e8f5e9', padding: '4px 8px', borderRadius: '12px', fontWeight: '600' }}>
                              ✓ Replied
                            </span>
                          </div>
                          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px', fontStyle: 'italic' }}>
                            " {msg.message} "
                          </p>
                          <div style={{ backgroundColor: '#fff', padding: '12px', borderRadius: '6px', borderLeft: '4px solid var(--primary)' }}>
                            <span style={{ fontWeight: '700', fontSize: '12px', color: 'var(--primary)', display: 'block', marginBottom: '4px' }}>Trainer says:</span>
                            <span style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{msg.reply}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Pending Questions (Sent) */}
                {messages.some(msg => !msg.reply) && (
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pending Questions</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {messages.map((msg) => !msg.reply && (
                        <div key={msg._id} style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                            <span style={{ fontWeight: '700', fontSize: '14px', color: 'var(--text-primary)' }}>{msg.subject}</span>
                            <span style={{ fontSize: '11px', color: '#856404', backgroundColor: '#fff3cd', padding: '4px 8px', borderRadius: '12px', fontWeight: '600' }}>
                              🟡 Awaiting Reply
                            </span>
                          </div>
                          <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                            {msg.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

    </Layout>
  );
};


export default Dashboard;
