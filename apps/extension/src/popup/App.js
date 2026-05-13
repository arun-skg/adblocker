import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
const Popup = () => {
    const [isEnabled, setIsEnabled] = useState(true);
    return (_jsxs("div", { style: { width: '320px', padding: '16px', backgroundColor: '#0f172a', color: 'white' }, children: [_jsxs("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }, children: [_jsx("h1", { style: { fontSize: '1.25rem', fontWeight: 'bold' }, children: "Enterprise AdBlock" }), _jsx("button", { onClick: () => setIsEnabled(!isEnabled), style: { padding: '4px 12px', borderRadius: '4px', backgroundColor: isEnabled ? '#16a34a' : '#dc2626', border: 'none', color: 'white' }, children: isEnabled ? 'ON' : 'OFF' })] }), _jsxs("div", { style: { backgroundColor: '#1e293b', borderRadius: '8px', padding: '24px', textAlign: 'center' }, children: [_jsx("span", { style: { fontSize: '2.25rem', fontWeight: '900', color: '#60a5fa' }, children: "0" }), _jsx("p", { style: { color: '#94a3b8', fontSize: '0.875rem', marginTop: '8px' }, children: "Ads Blocked on this Page" })] })] }));
};
export default Popup;
