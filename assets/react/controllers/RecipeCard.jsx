import React from 'react';

export default function RecipeCard({ title, description, time }) {
    return (
        <div style={{
            background: 'white', borderRadius: '12px', padding: '20px', width: '280px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)', fontFamily: 'sans-serif', margin: '10px'
        }}>
            <div style={{ fontSize: '40px', textAlign: 'center' }}>🥘</div>
            <h3 style={{ color: '#ff7f50', marginBottom: '10px' }}>{title}</h3>
            <p style={{ color: '#666', fontSize: '14px', height: '60px', overflow: 'hidden' }}>{description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                <span style={{ fontWeight: 'bold' }}>⏱ {time} min</span>
                <button style={{ background: '#ff7f50', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer' }}>Voir</button>
            </div>
        </div>
    );
}