
import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#A8E6CF','#379683','#A3D9A5','#86EFAC','#D1FAE5'];

export default function Dashboard(){
  const [growth, setGrowth] = useState([
    { month: 'Jan', aum: 5000000 },{ month: 'Feb', aum: 5200000 },{ month: 'Mar', aum: 5400000 },
    { month: 'Apr', aum: 5600000 },{ month: 'May', aum: 5800000 },{ month: 'Jun', aum: 6000000 },
    { month: 'Jul', aum: 6200000 },{ month: 'Aug', aum: 6400000 },{ month: 'Sep', aum: 6600000 },
    { month: 'Oct', aum: 6800000 }
  ]);

  const [portfolio, setPortfolio] = useState([
    { name: 'BTC', value: 30 },{ name: 'ETH', value: 25 },{ name: 'DeFi', value: 20 },{ name: 'AI Tokens', value: 15 },{ name: 'Other', value: 10 }
  ]);

  useEffect(()=>{
    const int = setInterval(()=>{
      setGrowth(prev=>{
        const last = prev[prev.length-1];
        const change = (Math.random()*0.04 - 0.01);
        const nextAum = Math.round(last.aum * (1+change));
        const nextDate = new Date().toLocaleDateString();
        const next = [...prev.slice(1), { month: nextDate, aum: nextAum }];
        return next;
      });
    }, 3000);
    return ()=>clearInterval(int);
  },[]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 card">
        <div className="flex items-center justify-between"><div style={{fontWeight:700}}>AUM Growth</div><div className="text-sm text-gray-500">Live simulation</div></div>
        <div style={{height:260}} className="mt-3">
          <ResponsiveContainer>
            <LineChart data={growth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(v)=>`$${v.toLocaleString()}`} />
              <Line type="monotone" dataKey="aum" stroke="#A3D9A5" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <div style={{fontWeight:700}}>Portfolio Composition</div>
        <div style={{height:260}} className="mt-3">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={portfolio} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {portfolio.map((entry, idx) => <Cell key={idx} fill={COLORS[idx % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
