import { useState, useEffect } from 'react';
import {
    Zap, Sun, Clock, Award, Shield, Target,
    Trash2, Plus, Monitor, Fan, Lightbulb, Snowflake, Waves, Tv,
    Smartphone, Router, Box, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Appliance {
    id: string;
    name: string;
    wattage: number;
    icon: any;
    count: number;
    hours: number;
}

// Livguard Official Load Values (Approx)
const applianceOptions = [
    { name: 'LED Bulb', wattage: 5, icon: Lightbulb },
    { name: 'LED Tubelight', wattage: 18, icon: Lightbulb },
    { name: 'Ceiling Fan', wattage: 80, icon: Fan },
    { name: 'Exhaust Fan', wattage: 40, icon: Fan },
    { name: 'LED TV', wattage: 65, icon: Tv },
    { name: 'Fridge (Upto 500L)', wattage: 335, icon: Waves },
    { name: 'Laptop', wattage: 45, icon: Monitor },
    { name: 'Phone Charger', wattage: 40, icon: Smartphone },
    { name: 'Set Top Box', wattage: 50, icon: Box },
    { name: 'WiFi Router', wattage: 20, icon: Router },
    { name: 'AC (1.5 Ton)', wattage: 1800, icon: Snowflake },
];

export const PowerCalculatorComponent = () => {
    const [activeTab, setActiveTab] = useState<'load' | 'financial'>('load');
    const [appliances, setAppliances] = useState<Appliance[]>([
        { id: '1', name: 'LED Bulb', wattage: 5, icon: Lightbulb, count: 5, hours: 6 },
        { id: '2', name: 'Ceiling Fan', wattage: 80, icon: Fan, count: 3, hours: 12 },
        { id: '3', name: 'Fridge (Upto 500L)', wattage: 335, icon: Waves, count: 1, hours: 24 },
    ]);

    const [monthlyBill, setMonthlyBill] = useState('');
    const [result, setResult] = useState<{
        totalLoad: number;
        dailyUnits: number;
        monthlyUnits: number;
        systemSize: number;
        numberOfPanels: number;
        estimatedCost: number;
        monthlySavings: number;
        yearlySavings: number;
        paybackPeriod: number;
        co2Offset: number;
        panelWattage: number;
    } | null>(null);

    const addAppliance = (option: typeof applianceOptions[0]) => {
        const newApp: Appliance = {
            id: Math.random().toString(36).substr(2, 9),
            ...option,
            count: 1,
            hours: 1
        };
        setAppliances([...appliances, newApp]);
    };

    const removeAppliance = (id: string) => {
        setAppliances(appliances.filter(a => a.id !== id));
    };

    const updateAppliance = (id: string, field: keyof Appliance, value: number) => {
        setAppliances(appliances.map(a => a.id === id ? { ...a, [field]: value } : a));
    };

    const calculateResults = (units: number) => {
        // Calculation Logic matching industry/Livguard standards:
        // 1kWp system generates approx 4 units/day in India
        // 1kWp system costs approx ₹60,000 (pre-subsidy)
        // Avg Tariff ₹8/unit

        const dailyUnits = units / 30;
        const systemSize = dailyUnits / 4; // 1kW generates 4 units
        const panelWattage = 540; // Livguard standard 540W Mono PERC
        const numberOfPanels = Math.ceil((systemSize * 1000) / panelWattage);
        const estimatedCost = systemSize * 60000;
        const monthlySavings = units * 8;
        const yearlySavings = monthlySavings * 12;
        const paybackPeriod = estimatedCost / yearlySavings;
        const co2Offset = systemSize * 1.5 * 12; // 1.5 tonnes per year per kW

        setResult({
            totalLoad: 0, // Calculated separately in load mode
            dailyUnits: parseFloat(dailyUnits.toFixed(2)),
            monthlyUnits: Math.round(units),
            systemSize: parseFloat(systemSize.toFixed(2)),
            numberOfPanels,
            estimatedCost: Math.round(estimatedCost),
            monthlySavings: Math.round(monthlySavings),
            yearlySavings: Math.round(yearlySavings),
            paybackPeriod: parseFloat(paybackPeriod.toFixed(1)),
            co2Offset: parseFloat(co2Offset.toFixed(2)),
            panelWattage
        });
    };

    const runLoadCalculation = () => {
        let totalWh = 0;
        let totalW = 0;
        appliances.forEach(app => {
            totalWh += app.wattage * app.count * app.hours;
            totalW += app.wattage * app.count;
        });
        const monthlyUnits = (totalWh / 1000) * 30;
        calculateResults(monthlyUnits);
        setResult(prev => prev ? { ...prev, totalLoad: parseFloat((totalW / 1000).toFixed(2)) } : null);
    };

    const runBillCalculation = () => {
        const bill = parseFloat(monthlyBill);
        if (!bill || bill <= 0) return;
        const monthlyUnits = bill / 8; // Assuming ₹8 tariff
        calculateResults(monthlyUnits);
    };

    return (
        <div className="w-full">
            <div className="bg-white rounded-[4rem] shadow-2xl border border-gray-100 overflow-hidden">
                {/* Tabs */}
                <div className="flex bg-gray-50 border-b border-gray-100 p-2 gap-2">
                    <button
                        onClick={() => setActiveTab('load')}
                        className={`flex-1 py-6 rounded-[1.5rem] text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'load' ? 'bg-gray-950 text-white shadow-xl px-10' : 'text-gray-400 hover:text-gray-900'}`}
                    >
                        Map Household Load
                    </button>
                    <button
                        onClick={() => setActiveTab('financial')}
                        className={`flex-1 py-6 rounded-[1.5rem] text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'financial' ? 'bg-gray-950 text-white shadow-xl px-10' : 'text-gray-400 hover:text-gray-900'}`}
                    >
                        Calculate by Bill
                    </button>
                </div>

                <div className="p-8 lg:p-16">
                    {activeTab === 'load' ? (
                        <div className="space-y-16">
                            {/* Selector Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {applianceOptions.map((opt, i) => (
                                    <button
                                        key={i}
                                        onClick={() => addAppliance(opt)}
                                        className="flex flex-col items-center justify-center p-6 border border-gray-100 rounded-3xl bg-gray-50/50 hover:bg-white hover:border-solar-yellow hover:shadow-xl transition-all group gap-4"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-gray-100 group-hover:bg-solar-yellow/20 group-hover:border-solar-yellow/30">
                                            <opt.icon className="w-6 h-6 text-gray-400 group-hover:text-gray-950" />
                                        </div>
                                        <span className="text-[10px] font-black text-gray-500 group-hover:text-gray-950 uppercase text-center leading-tight">{opt.name}</span>
                                    </button>
                                ))}
                            </div>

                            {/* List */}
                            <div className="space-y-6">
                                <AnimatePresence>
                                    {appliances.map((app) => (
                                        <motion.div
                                            key={app.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-8 bg-white border border-gray-100 rounded-[2.5rem] relative"
                                        >
                                            <div className="md:col-span-4 flex items-center gap-6">
                                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                                                    <app.icon className="w-6 h-6 text-solar-orange" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-black text-gray-950 tracking-tight">{app.name}</span>
                                                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{app.wattage} Watts</span>
                                                </div>
                                            </div>

                                            <div className="md:col-span-3">
                                                <div className="flex items-center bg-gray-50 rounded-2xl p-2 border border-gray-100">
                                                    <span className="text-[10px] font-black text-gray-400 uppercase px-4 shrink-0">Qty</span>
                                                    <input
                                                        type="number"
                                                        value={app.count}
                                                        onChange={(e) => updateAppliance(app.id, 'count', parseInt(e.target.value) || 0)}
                                                        className="w-full bg-transparent p-3 font-black text-gray-950 outline-none"
                                                    />
                                                </div>
                                            </div>

                                            <div className="md:col-span-3">
                                                <div className="flex items-center bg-gray-50 rounded-2xl p-2 border border-gray-100">
                                                    <span className="text-[10px] font-black text-gray-400 uppercase px-4 shrink-0">Hrs</span>
                                                    <input
                                                        type="number"
                                                        value={app.hours}
                                                        onChange={(e) => updateAppliance(app.id, 'hours', parseInt(e.target.value) || 0)}
                                                        className="w-full bg-transparent p-3 font-black text-gray-950 outline-none"
                                                    />
                                                </div>
                                            </div>

                                            <div className="md:col-span-2 flex justify-end">
                                                <button
                                                    onClick={() => removeAppliance(app.id)}
                                                    className="w-12 h-12 bg-gray-50 hover:bg-red-50 text-gray-300 hover:text-red-500 rounded-2xl transition-all flex items-center justify-center border border-transparent hover:border-red-100"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            <button
                                onClick={runLoadCalculation}
                                className="w-full py-8 bg-gray-950 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs hover:bg-solar-orange hover:shadow-2xl hover:shadow-solar-orange/30 transition-all active:scale-[0.98]"
                            >
                                Analyze Total Consumption
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-12 py-10">
                            <div className="max-w-xl mx-auto text-center space-y-8">
                                <div className="w-16 h-16 bg-solar-yellow/10 rounded-2xl flex items-center justify-center mx-auto mb-8">
                                    <Zap className="w-8 h-8 text-solar-yellow" />
                                </div>
                                <h2 className="text-2xl font-black text-gray-950 tracking-tighter">Enter your monthly billing data</h2>
                                <p className="text-gray-500 font-medium text-sm">We'll use your current expenses to back-calculate your generation needs and ROI timelines.</p>
                                <div className="relative">
                                    <span className="absolute left-10 top-1/2 -translate-y-1/2 font-black text-2xl text-gray-300">₹</span>
                                    <input
                                        type="number"
                                        value={monthlyBill}
                                        onChange={(e) => setMonthlyBill(e.target.value)}
                                        className="w-full px-16 py-8 text-3xl font-black rounded-[2rem] border-2 border-gray-100 bg-gray-50 focus:bg-white focus:border-solar-yellow focus:ring-8 focus:ring-solar-yellow/5 outline-none transition-all tracking-tighter"
                                        placeholder="5000"
                                    />
                                </div>
                                <button
                                    onClick={runBillCalculation}
                                    className="w-full py-8 bg-gray-950 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-xs hover:bg-solar-orange transition-all"
                                >
                                    Calculate Financial Savings
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-20 space-y-12"
                    >
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Main ROI Card */}
                            <div className="lg:col-span-1 bg-gray-950 p-12 rounded-[4rem] text-white overflow-hidden relative group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-solar-yellow/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="text-[10px] font-black text-solar-yellow uppercase tracking-[0.4em] mb-12">Total ROI Analysis</div>
                                    <div className="flex-grow space-y-6">
                                        <div>
                                            <div className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-2">Monthly Savings</div>
                                            <div className="text-4xl font-black text-white tracking-tighter">₹{result.monthlySavings.toLocaleString()}</div>
                                        </div>
                                        <div>
                                            <div className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-2">Yearly Revenue</div>
                                            <div className="text-2xl font-black text-solar-yellow tracking-tighter">₹{result.yearlySavings.toLocaleString()}</div>
                                        </div>
                                    </div>
                                    <div className="mt-8 p-6 bg-white/5 rounded-3xl border border-white/10 text-center">
                                        <div className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">Investment Payback</div>
                                        <div className="text-2xl font-black text-white tracking-tighter">{result.paybackPeriod} Years</div>
                                    </div>
                                </div>
                            </div>

                            {/* Requirement Card */}
                            <div className="lg:col-span-1 bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-solar-orange/5 rounded-full blur-3xl" />
                                <div className="relative z-10">
                                    <div className="text-[10px] font-black text-solar-orange uppercase tracking-[0.4em] mb-12">System Sizing</div>
                                    <div className="space-y-12">
                                        <div>
                                            <div className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Required Plant Size</div>
                                            <div className="text-5xl font-black text-gray-950 tracking-tighter flex items-end gap-2">
                                                {result.systemSize}<span className="text-lg text-gray-300 pb-2">kWp</span>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-8">
                                            <div className="p-6 bg-gray-50 rounded-3xl">
                                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Panels</div>
                                                <div className="text-2xl font-black text-gray-950">{result.numberOfPanels} Pcs</div>
                                                <div className="text-[10px] text-gray-400 font-bold">{result.panelWattage}W Mono</div>
                                            </div>
                                            <div className="p-6 bg-gray-50 rounded-3xl">
                                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Generation</div>
                                                <div className="text-2xl font-black text-gray-950">~{Math.round(result.systemSize * 4)}</div>
                                                <div className="text-[10px] text-gray-400 font-bold">Units / Day*</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Impact Card */}
                            <div className="lg:col-span-1 bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl overflow-hidden group">
                                <div className="text-[10px] font-black text-green-500 uppercase tracking-[0.4em] mb-12">Carbon Footprint</div>
                                <div className="text-5xl font-black text-gray-950 tracking-tighter flex items-end gap-2 mb-8">
                                    {result.co2Offset}<span className="text-lg text-gray-300 pb-2">Tonnes</span>
                                </div>
                                <div className="p-8 bg-green-50 rounded-[2.5rem] border border-green-100 text-center relative">
                                    <div className="absolute top-0 right-0 p-4">
                                        <Sun className="w-6 h-6 text-green-500/20" />
                                    </div>
                                    <div className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-3">Eco Impact</div>
                                    <p className="text-green-600/70 font-bold text-sm leading-relaxed">
                                        Equivalent to planting <span className="text-green-600 text-lg">{Math.round(result.co2Offset * 45)}</span> mature trees over the system lifespan.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Price Detail */}
                        <div className="bg-gray-50 p-12 rounded-[3.5rem] border border-white flex flex-col lg:flex-row items-center justify-between gap-12 shadow-sm">
                            <div className="flex items-center gap-8">
                                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-sm">
                                    <Award className="w-10 h-10 text-solar-orange" />
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Estimated Investment</div>
                                    <div className="text-2xl font-black text-gray-950 tracking-tighter">₹{result.estimatedCost.toLocaleString()}*</div>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span className="text-xs font-black text-gray-950 uppercase tracking-widest">Incl. Installation</span>
                                </div>
                                <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span className="text-xs font-black text-gray-950 uppercase tracking-widest">Subsidy Eligible</span>
                                </div>
                                <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                                    <span className="text-xs font-black text-gray-950 uppercase tracking-widest">25Y Warranty</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const CheckCircle2 = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);
