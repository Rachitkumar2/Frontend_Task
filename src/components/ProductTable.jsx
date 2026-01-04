import React from 'react';
import { Edit2 } from 'lucide-react';

const ProductTable = ({ products, onEdit }) => {
    return (
        <div className="card" style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                    <tr>
                        <th style={{ padding: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Name</th>
                        <th style={{ padding: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Category</th>
                        <th style={{ padding: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Price</th>
                        <th style={{ padding: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600 }}>Stock</th>
                        <th style={{ padding: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600, textAlign: 'right' }}>Actions</th>
                    </tr>
                </thead>
                <tbody style={{ fontSize: '0.875rem' }}>
                    {products.map((product) => (
                        <tr key={product.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                            <td style={{ padding: '1rem', fontWeight: 500 }}>{product.name}</td>
                            <td style={{ padding: '1rem', color: '#64748b' }}>
                                <span style={{
                                    backgroundColor: '#f1f5f9',
                                    padding: '0.25rem 0.5rem',
                                    borderRadius: '0.25rem',
                                    fontSize: '0.75rem',
                                    fontWeight: 600
                                }}>
                                    {product.category}
                                </span>
                            </td>
                            <td style={{ padding: '1rem', fontFamily: 'monospace', fontSize: '0.9rem' }}>₹{product.price.toFixed(2)}</td>
                            <td style={{ padding: '1rem' }}>
                                <span style={{ color: product.stock > 10 ? '#22c55e' : '#ef4444', fontWeight: 500 }}>
                                    {product.stock}
                                </span>
                            </td>
                            <td style={{ padding: '1rem', textAlign: 'right' }}>
                                <button
                                    onClick={() => onEdit(product)}
                                    className="btn btn-secondary"
                                    style={{ padding: '0.25rem 0.5rem' }}
                                >
                                    <Edit2 size={14} style={{ marginRight: '0.25rem' }} /> Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;
