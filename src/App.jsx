import { useState, useEffect } from 'react';

export default function App() {
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');
    const [filter, setFilter] = useState('all');

    // Persistence: Load from LocalStorage
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('obsidian_focus_final'));
        if (saved) setTodos(saved);
    }, []);

    // Persistence: Save to LocalStorage
    useEffect(() => {
        localStorage.setItem('obsidian_focus_final', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        setTodos([{ id: Date.now(), text: input, completed: false }, ...todos]);
        setInput('');
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    const toggleTodo = (id) => {
        setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    };

    const filteredTodos = todos.filter((t) => {
        if (filter === 'completed') return t.completed;
        if (filter === 'pending') return !t.completed;
        return true;
    });

    return (
        /* MAIN BACKGROUND: Deep Black */
        <div className="min-h-screen bg-[#0b011a] flex justify-center py-10 md:py-20 px-4 selection:bg-violet-500 selection:text-white">
            {/* 💳 THE MAIN PAGE-CARD */}
            <div
                className="w-full max-w-6xl bg-[#0d0d0d] border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] p-6 md:p-16 relative overflow-hidden"
                style={{ borderRadius: '4px' }}>
                {/* Subtle Top Glow Accent */}
                <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-50"></div>

                <div className="relative z-10">
                    {/* HEADING SECTION */}
                    <header className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
                        <div>
                            <h1 className="text-5xl font-black tracking-tighter text-white">
                                FOCUS<span className="text-violet-500">.</span>
                            </h1>
                            <p className="text-[10px] font-mono tracking-[0.5em] uppercase text-white/30 mt-2">
                                {todos.length} Task
                            </p>
                        </div>

                        {/* NAV: Compact Glass Tabs */}
                        <nav className="flex bg-white/5 p-1 rounded-[4px] border border-white/5">
                            {['all', 'pending', 'completed'].map((f) => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    className={`px-6 py-2 rounded-[2px] text-[10px] font-bold uppercase tracking-widest transition-all ${
                                        filter === f
                                            ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/20'
                                            : 'text-white/40 hover:text-white'
                                    }`}>
                                    {f}
                                </button>
                            ))}
                        </nav>
                    </header>

                    {/* INPUT SECTION: Compact & Sharp */}
                    <form onSubmit={addTodo} className="mb-16 max-w-xl">
                        <div className="relative group">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Record a new node..."
                                className="w-full bg-white/5 border border-white/10 p-4 text-lg outline-none transition-all focus:border-violet-500/50 text-white placeholder:text-white/10"
                                style={{ borderRadius: '4px' }}
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-black font-bold text-xl hover:bg-violet-500 hover:text-white transition-all active:scale-95 shadow-xl"
                                style={{ borderRadius: '4px' }}>
                                +
                            </button>
                        </div>
                    </form>

                    {/* TASKS: Masonry Grid Layout */}
                    <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
                        {filteredTodos.map((todo) => (
                            <div
                                key={todo.id}
                                /* NO DIMMING: bg stays solid white/[0.03] */
                                className={`break-inside-avoid relative p-8 border transition-all duration-500 group shadow-2xl bg-white/[0.03] backdrop-blur-xl border-white/10 ${
                                    todo.completed ? 'border-violet-500/40' : 'hover:border-violet-500/30'
                                }`}
                                style={{ borderRadius: '4px' }}>
                                <div className="flex justify-between items-center mb-6">
                                    {/* STATUS INDICATOR: Green for done, Violet pulse for active */}
                                    <div className="flex items-center gap-2">
                                        <div
                                            className={`w-2 h-2 ${todo.completed ? 'bg-green-400 shadow-[0_0_8px_#4ade80]' : 'bg-violet-500 animate-pulse shadow-[0_0_8px_#8b5cf6]'}`}></div>
                                        <span className="text-[8px] font-black tracking-widest uppercase text-white/20">
                                            ID-{todo.id.toString().slice(-4)}
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => deleteTodo(todo.id)}
                                        className="text-[9px] font-black tracking-widest transition-colors text-white/40 hover:text-red-500">
                                        DELETE
                                    </button>
                                </div>

                                {/* TASK TEXT: Sharp white text even when completed */}
                                <p
                                    className={`text-xl font-bold leading-tight mb-10 tracking-tight text-white transition-all ${
                                        todo.completed ? 'line-through italic text-violet-200' : ''
                                    }`}>
                                    {todo.text}
                                </p>

                                {/* ACTION BUTTON: Solid Violet for Completed */}
                                <button
                                    onClick={() => toggleTodo(todo.id)}
                                    className={`w-full py-3 text-[9px] font-black uppercase tracking-[0.3em] transition-all border ${
                                        todo.completed
                                            ? 'bg-violet-600 text-white border-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-900/40'
                                            : 'bg-white text-black border-white hover:bg-violet-600 hover:text-white hover:border-violet-600 shadow-md'
                                    }`}
                                    style={{ borderRadius: '2px' }}>
                                    {todo.completed ? 'Completed' : 'Done'}
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* EMPTY STATE */}
                    {filteredTodos.length === 0 && (
                        <div className="text-center py-24 opacity-10 italic text-2xl font-light text-white tracking-widest select-none">
                            Tasks
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
