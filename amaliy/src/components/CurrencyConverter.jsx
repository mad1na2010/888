// components/CurrencyConverter.jsx
import React, { useEffect, useReducer } from 'react';

const initialState = { amount: 1, from: 'USD', to: 'UZS', result: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'SET_AMOUNT': return { ...state, amount: action.payload };
    case 'SET_CURRENCY': return { ...state, [action.name]: action.payload };
    case 'SET_RESULT': return { ...state, result: (state.amount * action.payload).toFixed(2) };
    default: return state;
  }
}

const CurrencyConverter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    fetch(`https://api.exchangerate-api.com/v4/latest/${state.from}`)
      .then(res => res.json())
      .then(data => dispatch({ type: 'SET_RESULT', payload: data.rates[state.to] }));
  }, [state.from, state.to, state.amount]);

  return (
    <div className="p-8 bg-emerald-50 border-4 border-emerald-600 rounded-[2rem] shadow-[10px_10px_0px_0px_rgba(5,150,105,1)]">
      <h2 className="text-2xl font-black text-emerald-900 mb-6 flex items-center gap-2">
        <span className="text-3xl">💸</span> Converter
      </h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase text-emerald-700 mb-1 ml-1">Summa</label>
          <input 
            type="number" 
            className="w-full p-4 bg-white border-2 border-emerald-200 rounded-xl font-bold text-emerald-900 outline-none focus:border-emerald-500 transition-colors"
            value={state.amount} 
            onChange={(e) => dispatch({ type: 'SET_AMOUNT', payload: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-3">
          <select className="flex-1 p-3 bg-white border-2 border-emerald-200 rounded-xl font-bold" onChange={(e) => dispatch({ type: 'SET_CURRENCY', name: 'from', payload: e.target.value })}>
            <option value="USD">🇺🇸 USD</option>
            <option value="EUR">🇪🇺 EUR</option>
          </select>
          <div className="p-2 bg-emerald-600 rounded-full text-white">⇄</div>
          <select className="flex-1 p-3 bg-white border-2 border-emerald-200 rounded-xl font-bold" onChange={(e) => dispatch({ type: 'SET_CURRENCY', name: 'to', payload: e.target.value })}>
            <option value="UZS">🇺🇿 UZS</option>
            <option value="RUB">🇷🇺 RUB</option>
          </select>
        </div>

        <div className="mt-8 p-6 bg-emerald-600 rounded-2xl text-white text-center shadow-inner">
          <p className="text-sm opacity-80 mb-1">Jami summa:</p>
          <p className="text-3xl font-black">{state.result} <span className="text-xl">{state.to}</span></p>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;