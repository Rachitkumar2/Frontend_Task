import React from 'react';
import { Edit2, Package } from 'lucide-react';

const ProductCard = ({ product, onEdit }) => {
    return (
        <div className="card">
            <div style={{
                height: '160px',
                background: 'linear-gradient(135deg, #e0e7ff 0%, #f3f4f6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#6366f1'
            }}>
                <Package size={48} />
            </div>
            <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                        <span style={{
                            fontSize: '0.75rem',
                            textTransform: 'uppercase',
                            color: '#64748b',
                            fontWeight: 600,
                            letterSpacing: '0.05em'
                        }}>
                            {product.category}
                        </span>
                        <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{product.name}</h3>
                    </div>
                    <span style={{
                        fontWeight: 700,
                        color: '#4f46e5',
                        fontSize: '1.125rem'
                    }}>
                        ₹{product.price.toFixed(2)}
                    </span>
                </div>

                <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem', lineHeight: 1.5 }}>
                    {product.description || "No description available."}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                    <span style={{
                        fontSize: '0.875rem',
                        color: product.stock > 10 ? '#22c55e' : '#ef4444',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontWeight: 500
                    }}>
                        <div style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            backgroundColor: product.stock > 10 ? '#22c55e' : '#ef4444'
                        }} />
                        {product.stock} in stock
                    </span>

                    <button
                        onClick={() => onEdit(product)}
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem', borderRadius: '50%' }}
                        aria-label="Edit product"
                    >
                        <Edit2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
