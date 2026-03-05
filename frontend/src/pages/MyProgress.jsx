import { useState, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import { useAuth } from '../context/AuthContext';
import { Activity, Utensils, TrendingUp, Trash2, Loader } from 'lucide-react';

const MyProgress = () => {
    const { user } = useAuth();
    const [workoutDays, setWorkoutDays] = useState(0);
    const [foodTrackedDays, setFoodTrackedDays] = useState(0);
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Load progress from backend
    useEffect(() => {
        if (user?._id) {
            fetchProgress();
        }
    }, [user]);

    // Refetch data when page becomes visible (user navigates back to this page)
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible' && user?._id) {
                fetchProgress();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [user]);

    const fetchProgress = async () => {
        try {
            setLoading(true);
            const res = await fetch(`/api/my-progress/${user._id}`);
            if (res.ok) {
                const data = await res.json();
                setWorkoutDays(data.workoutDays || 0);
                setFoodTrackedDays(data.foodTrackedDays || 0);
                setMeals(data.meals || []);
            }
        } catch (err) {
            console.error('Failed to fetch progress:', err);
        } finally {
            setLoading(false);
        }
    };

    const incrementWorkoutDays = async () => {
        setSaving(true);
        try {
            const newCount = workoutDays + 1;
            const res = await fetch(`/api/my-progress/${user._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ workoutDays: newCount }),
            });
            if (res.ok) {
                const data = await res.json();
                setWorkoutDays(data.workoutDays);
            }
        } catch (err) {
            console.error('Failed to update workouts:', err);
            alert('Failed to log workout');
        } finally {
            setSaving(false);
        }
    };

    const incrementFoodDays = async () => {
        setSaving(true);
        try {
            const newCount = foodTrackedDays + 1;
            const res = await fetch(`/api/my-progress/${user._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ foodTrackedDays: newCount }),
            });
            if (res.ok) {
                const data = await res.json();
                setFoodTrackedDays(data.foodTrackedDays);
            }
        } catch (err) {
            console.error('Failed to update food days:', err);
            alert('Failed to log food');
        } finally {
            setSaving(false);
        }
    };

    const removeMeal = async (mealId) => {
        try {
            const res = await fetch(`/api/my-progress/${user._id}/meals/${mealId}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                const data = await res.json();
                setMeals(data.meals || []);
            }
        } catch (err) {
            console.error('Failed to remove meal:', err);
            alert('Failed to remove meal');
        }
    };

    const resetProgress = async () => {
        if (!confirm('Are you sure you want to reset your progress?')) return;
        try {
            setSaving(true);
            const res = await fetch(`/api/my-progress/${user._id}`, {
                method: 'DELETE',
            });
            if (res.ok) {
                const data = await res.json();
                setWorkoutDays(data.workoutDays || 0);
                setFoodTrackedDays(data.foodTrackedDays || 0);
                setMeals(data.meals || []);
            }
        } catch (err) {
            console.error('Failed to reset progress:', err);
            alert('Failed to reset progress');
        } finally {
            setSaving(false);
        }
    };

    // Group meals by date
    const groupedMeals = meals.reduce((acc, meal) => {
        const mealDate = new Date(meal.date).toISOString().split('T')[0];
        if (!acc[mealDate]) {
            acc[mealDate] = [];
        }
        acc[mealDate].push(meal);
        return acc;
    }, {});

    const calculateMacros = (mealArray) => {
        return {
            calories: mealArray.reduce((acc, meal) => acc + meal.calories, 0),
            protein: mealArray.reduce((acc, meal) => acc + parseFloat(meal.protein), 0).toFixed(1),
            carbs: mealArray.reduce((acc, meal) => acc + parseFloat(meal.carbs), 0).toFixed(1),
            fat: mealArray.reduce((acc, meal) => acc + parseFloat(meal.fat), 0).toFixed(1)
        };
    };

    const totalCalories = meals.reduce((acc, meal) => acc + meal.calories, 0);
    const totalProtein = meals.reduce((acc, meal) => acc + parseFloat(meal.protein), 0).toFixed(1);
    const totalCarbs = meals.reduce((acc, meal) => acc + parseFloat(meal.carbs), 0).toFixed(1);
    const totalFat = meals.reduce((acc, meal) => acc + parseFloat(meal.fat), 0).toFixed(1);

    const getDateDisplay = (dateString) => {
        const date = new Date(dateString + 'T00:00:00');
        const day = date.toLocaleDateString('en-US', { weekday: 'short' });
        const dateFormatted = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        return { day, dateFormatted };
    };

    if (loading) {
        return (
            <Layout>
                <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
                    <Loader size={32} style={{ animation: 'spin 1s linear infinite', marginBottom: '12px' }} />
                    <p>Loading your progress...</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '40px' }}>
                    <h1 style={{
                        fontSize: '32px',
                        fontWeight: '800',
                        color: 'var(--text-primary)',
                        marginBottom: '8px'
                    }}>
                        My Progress
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>
                        Track your fitness and nutrition journey
                    </p>
                </div>

                {/* Stats Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '24px',
                    marginBottom: '40px'
                }}>
                    {/* Workouts Card */}
                    <div style={{
                        backgroundColor: '#fff',
                        borderRadius: '12px',
                        padding: '32px 24px',
                        boxShadow: 'var(--shadow-sm)',
                        border: '1px solid var(--border-light)',
                        textAlign: 'center',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                        }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            marginBottom: '16px'
                        }}>
                            <div style={{
                                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                                borderRadius: '50%',
                                padding: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Activity size={32} color='var(--primary)' />
                            </div>
                        </div>
                        <h3 style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--text-secondary)',
                            marginBottom: '8px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                        }}>
                            Days Worked Out
                        </h3>
                        <p style={{
                            fontSize: '48px',
                            fontWeight: '800',
                            color: 'var(--primary)',
                            margin: '16px 0'
                        }}>
                            {workoutDays}
                        </p>
                        <p style={{
                            color: 'var(--text-secondary)',
                            fontSize: '14px',
                            marginBottom: '20px'
                        }}>
                            Keep up the great work!
                        </p>
                        <button
                            onClick={incrementWorkoutDays}
                            disabled={saving}
                            style={{
                                backgroundColor: saving ? '#ccc' : 'var(--primary)',
                                color: '#fff',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '6px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: saving ? 'not-allowed' : 'pointer',
                                transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => !saving && (e.target.style.backgroundColor = '#45a049')}
                            onMouseLeave={(e) => !saving && (e.target.style.backgroundColor = 'var(--primary)')}
                        >
                            {saving ? 'Saving...' : 'Log Workout'}
                        </button>
                    </div>

                    {/* Food Tracking Card */}
                    <div style={{
                        backgroundColor: '#fff',
                        borderRadius: '12px',
                        padding: '32px 24px',
                        boxShadow: 'var(--shadow-sm)',
                        border: '1px solid var(--border-light)',
                        textAlign: 'center',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                        }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            marginBottom: '16px'
                        }}>
                            <div style={{
                                backgroundColor: 'rgba(255, 152, 0, 0.1)',
                                borderRadius: '50%',
                                padding: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Utensils size={32} color='#FF9800' />
                            </div>
                        </div>
                        <h3 style={{
                            fontSize: '14px',
                            fontWeight: '600',
                            color: 'var(--text-secondary)',
                            marginBottom: '8px',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                        }}>
                            Days Food Tracked
                        </h3>
                        <p style={{
                            fontSize: '48px',
                            fontWeight: '800',
                            color: '#FF9800',
                            margin: '16px 0'
                        }}>
                            {foodTrackedDays}
                        </p>
                        <p style={{
                            color: 'var(--text-secondary)',
                            fontSize: '14px',
                            marginBottom: '20px'
                        }}>
                            Stay consistent with nutrition!
                        </p>
                        <button
                            onClick={incrementFoodDays}
                            disabled={saving}
                            style={{
                                backgroundColor: saving ? '#ccc' : '#FF9800',
                                color: '#fff',
                                border: 'none',
                                padding: '10px 20px',
                                borderRadius: '6px',
                                fontSize: '14px',
                                fontWeight: '600',
                                cursor: saving ? 'not-allowed' : 'pointer',
                                transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => !saving && (e.target.style.backgroundColor = '#E68900')}
                            onMouseLeave={(e) => !saving && (e.target.style.backgroundColor = '#FF9800')}
                        >
                            {saving ? 'Saving...' : 'Log Food'}
                        </button>
                    </div>
                </div>

                {/* Food Tracking Section */}
                <div style={{ marginBottom: '40px' }}>
                    <h2 style={{
                        fontSize: '24px',
                        fontWeight: '700',
                        marginBottom: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                    }}>
                        <Utensils size={28} color='#FF9800' />
                        Tracked Foods & Macros
                    </h2>

                    {meals.length === 0 ? (
                        <div style={{
                            backgroundColor: '#fff',
                            borderRadius: '12px',
                            padding: '48px 24px',
                            textAlign: 'center',
                            color: 'var(--text-secondary)',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--border-light)'
                        }}>
                            <Utensils size={48} style={{ color: '#ddd', margin: '0 auto 16px' }} />
                            <p style={{ fontSize: '16px' }}>No foods tracked yet. Add meals from the Dashboard to see them here!</p>
                        </div>
                    ) : (
                        <>
                            {Object.entries(groupedMeals).reverse().map(([dateString, dayMeals]) => {
                                const { day, dateFormatted } = getDateDisplay(dateString);
                                const dayMacros = calculateMacros(dayMeals);

                                return (
                                    <div key={dateString} style={{ marginBottom: '32px' }}>
                                        {/* Date Header */}
                                        <div style={{
                                            marginBottom: '16px',
                                            padding: '16px',
                                            backgroundColor: 'rgba(76, 175, 80, 0.08)',
                                            borderRadius: '8px',
                                            borderLeft: '4px solid var(--primary)'
                                        }}>
                                            <h3 style={{
                                                fontSize: '18px',
                                                fontWeight: '700',
                                                color: 'var(--text-primary)',
                                                margin: 0
                                            }}>
                                                {day}, {dateFormatted}
                                            </h3>
                                        </div>

                                        {/* Side-by-Side Layout: Foods on Left, Totals on Right */}
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: '2fr 1fr',
                                            gap: '24px'
                                        }}>
                                            {/* Left: Meals Grid */}
                                            <div style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                                                gap: '16px'
                                            }}>
                                                {dayMeals.map(meal => (
                                                    <div key={meal.id} style={{
                                                        backgroundColor: '#fff',
                                                        borderRadius: '12px',
                                                        padding: '16px',
                                                        boxShadow: 'var(--shadow-sm)',
                                                        border: '1px solid var(--border-light)',
                                                        position: 'relative',
                                                        transition: 'transform 0.2s, box-shadow 0.2s'
                                                    }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                                            e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.transform = 'translateY(0)';
                                                            e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                                                        }}>
                                                        <div style={{
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'start',
                                                            marginBottom: '12px'
                                                        }}>
                                                            <div>
                                                                <h4 style={{
                                                                    fontSize: '14px',
                                                                    fontWeight: '700',
                                                                    color: 'var(--text-primary)',
                                                                    marginBottom: '4px'
                                                                }}>
                                                                    {meal.name}
                                                                </h4>
                                                                <p style={{
                                                                    fontSize: '11px',
                                                                    color: 'var(--text-secondary)',
                                                                    margin: 0
                                                                }}>
                                                                    {meal.amount}{meal.unit === '100g' ? 'g' : (meal.unit.includes('egg') ? ' eggs' : '')}
                                                                </p>
                                                            </div>
                                                            <button
                                                                onClick={() => removeMeal(meal.id)}
                                                                disabled={saving}
                                                                style={{
                                                                    background: 'none',
                                                                    border: 'none',
                                                                    color: '#f44336',
                                                                    cursor: saving ? 'not-allowed' : 'pointer',
                                                                    padding: '4px',
                                                                    transition: 'color 0.2s',
                                                                    opacity: saving ? 0.5 : 1
                                                                }}
                                                                onMouseEnter={(e) => !saving && (e.target.style.color = '#d32f2f')}
                                                                onMouseLeave={(e) => !saving && (e.target.style.color = '#f44336')}
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>

                                                        {/* Calories */}
                                                        <div style={{
                                                            backgroundColor: 'rgba(255, 152, 0, 0.1)',
                                                            borderRadius: '6px',
                                                            padding: '8px',
                                                            marginBottom: '8px',
                                                            textAlign: 'center'
                                                        }}>
                                                            <p style={{
                                                                fontSize: '18px',
                                                                fontWeight: '800',
                                                                color: '#FF9800',
                                                                margin: 0
                                                            }}>
                                                                {meal.calories}
                                                            </p>
                                                            <p style={{
                                                                fontSize: '10px',
                                                                color: 'var(--text-secondary)',
                                                                margin: '3px 0 0 0'
                                                            }}>
                                                                kcal
                                                            </p>
                                                        </div>

                                                        {/* Macros */}
                                                        <div style={{
                                                            display: 'grid',
                                                            gridTemplateColumns: '1fr 1fr 1fr',
                                                            gap: '6px'
                                                        }}>
                                                            <div style={{
                                                                backgroundColor: 'rgba(244, 67, 54, 0.05)',
                                                                borderRadius: '6px',
                                                                padding: '6px',
                                                                textAlign: 'center'
                                                            }}>
                                                                <p style={{
                                                                    fontSize: '12px',
                                                                    fontWeight: '700',
                                                                    color: '#f44336',
                                                                    margin: 0
                                                                }}>
                                                                    {meal.protein}
                                                                </p>
                                                                <p style={{
                                                                    fontSize: '9px',
                                                                    color: 'var(--text-secondary)',
                                                                    margin: '2px 0 0 0'
                                                                }}>
                                                                    P
                                                                </p>
                                                            </div>

                                                            <div style={{
                                                                backgroundColor: 'rgba(76, 175, 80, 0.05)',
                                                                borderRadius: '6px',
                                                                padding: '6px',
                                                                textAlign: 'center'
                                                            }}>
                                                                <p style={{
                                                                    fontSize: '12px',
                                                                    fontWeight: '700',
                                                                    color: '#4CAF50',
                                                                    margin: 0
                                                                }}>
                                                                    {meal.carbs}
                                                                </p>
                                                                <p style={{
                                                                    fontSize: '9px',
                                                                    color: 'var(--text-secondary)',
                                                                    margin: '2px 0 0 0'
                                                                }}>
                                                                    C
                                                                </p>
                                                            </div>

                                                            <div style={{
                                                                backgroundColor: 'rgba(255, 193, 7, 0.05)',
                                                                borderRadius: '6px',
                                                                padding: '6px',
                                                                textAlign: 'center'
                                                            }}>
                                                                <p style={{
                                                                    fontSize: '12px',
                                                                    fontWeight: '700',
                                                                    color: '#FFC107',
                                                                    margin: 0
                                                                }}>
                                                                    {meal.fat}
                                                                </p>
                                                                <p style={{
                                                                    fontSize: '9px',
                                                                    color: 'var(--text-secondary)',
                                                                    margin: '2px 0 0 0'
                                                                }}>
                                                                    F
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Right: Daily Totals */}
                                            <div style={{
                                                backgroundColor: 'rgba(76, 175, 80, 0.05)',
                                                borderLeft: '4px solid var(--primary)',
                                                borderRadius: '8px',
                                                padding: '20px',
                                                height: 'fit-content',
                                                position: 'sticky',
                                                top: '100px'
                                            }}>
                                                <h4 style={{
                                                    fontSize: '14px',
                                                    fontWeight: '700',
                                                    color: 'var(--text-secondary)',
                                                    textTransform: 'uppercase',
                                                    margin: '0 0 16px 0',
                                                    letterSpacing: '0.5px'
                                                }}>
                                                    Day's Totals
                                                </h4>

                                                <div style={{
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: '12px'
                                                }}>
                                                    {/* Calories Total */}
                                                    <div style={{
                                                        backgroundColor: '#fff',
                                                        borderRadius: '8px',
                                                        padding: '12px',
                                                        textAlign: 'center',
                                                        borderLeft: '4px solid #FF9800'
                                                    }}>
                                                        <p style={{
                                                            fontSize: '20px',
                                                            fontWeight: '800',
                                                            color: '#FF9800',
                                                            margin: '0 0 4px 0'
                                                        }}>
                                                            {dayMacros.calories}
                                                        </p>
                                                        <p style={{
                                                            fontSize: '11px',
                                                            color: 'var(--text-secondary)',
                                                            margin: 0
                                                        }}>
                                                            Calories
                                                        </p>
                                                    </div>

                                                    {/* Protein Total */}
                                                    <div style={{
                                                        backgroundColor: '#fff',
                                                        borderRadius: '8px',
                                                        padding: '12px',
                                                        textAlign: 'center',
                                                        borderLeft: '4px solid #f44336'
                                                    }}>
                                                        <p style={{
                                                            fontSize: '20px',
                                                            fontWeight: '800',
                                                            color: '#f44336',
                                                            margin: '0 0 4px 0'
                                                        }}>
                                                            {dayMacros.protein}g
                                                        </p>
                                                        <p style={{
                                                            fontSize: '11px',
                                                            color: 'var(--text-secondary)',
                                                            margin: 0
                                                        }}>
                                                            Protein
                                                        </p>
                                                    </div>

                                                    {/* Carbs Total */}
                                                    <div style={{
                                                        backgroundColor: '#fff',
                                                        borderRadius: '8px',
                                                        padding: '12px',
                                                        textAlign: 'center',
                                                        borderLeft: '4px solid #4CAF50'
                                                    }}>
                                                        <p style={{
                                                            fontSize: '20px',
                                                            fontWeight: '800',
                                                            color: '#4CAF50',
                                                            margin: '0 0 4px 0'
                                                        }}>
                                                            {dayMacros.carbs}g
                                                        </p>
                                                        <p style={{
                                                            fontSize: '11px',
                                                            color: 'var(--text-secondary)',
                                                            margin: 0
                                                        }}>
                                                            Carbs
                                                        </p>
                                                    </div>

                                                    {/* Fat Total */}
                                                    <div style={{
                                                        backgroundColor: '#fff',
                                                        borderRadius: '8px',
                                                        padding: '12px',
                                                        textAlign: 'center',
                                                        borderLeft: '4px solid #FFC107'
                                                    }}>
                                                        <p style={{
                                                            fontSize: '20px',
                                                            fontWeight: '800',
                                                            color: '#FFC107',
                                                            margin: '0 0 4px 0'
                                                        }}>
                                                            {dayMacros.fat}g
                                                        </p>
                                                        <p style={{
                                                            fontSize: '11px',
                                                            color: 'var(--text-secondary)',
                                                            margin: 0
                                                        }}>
                                                            Fat
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </>
                    )}
                </div>

                {/* Summary Section */}
                <div style={{
                    backgroundColor: 'rgba(76, 175, 80, 0.05)',
                    borderLeft: '4px solid var(--primary)',
                    borderRadius: '8px',
                    padding: '24px',
                    marginBottom: '24px'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '12px'
                    }}>
                        <TrendingUp size={24} color='var(--primary)' />
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)' }}>
                            Your Progress Summary
                        </h3>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                        You've logged <strong>{workoutDays} workout session{workoutDays !== 1 ? 's' : ''}</strong> and 
                        tracked food for <strong>{foodTrackedDays} day{foodTrackedDays !== 1 ? 's' : ''}</strong>. 
                        Keep building these habits to achieve your fitness goals! ??
                    </p>
                </div>

                {/* Reset Button */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={resetProgress}
                        disabled={saving}
                        style={{
                            backgroundColor: 'transparent',
                            color: saving ? '#ccc' : 'var(--text-secondary)',
                            border: saving ? '1px solid #ccc' : '1px solid var(--border-light)',
                            padding: '10px 20px',
                            borderRadius: '6px',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: saving ? 'not-allowed' : 'pointer',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            if (!saving) {
                                e.target.style.backgroundColor = '#fee';
                                e.target.style.borderColor = '#f44336';
                                e.target.style.color = '#f44336';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (!saving) {
                                e.target.style.backgroundColor = 'transparent';
                                e.target.style.borderColor = 'var(--border-light)';
                                e.target.style.color = 'var(--text-secondary)';
                            }
                        }}
                    >
                        {saving ? 'Resetting...' : 'Reset Progress'}
                    </button>
                </div>
            </div>
        </Layout>
    );
};

export default MyProgress;
