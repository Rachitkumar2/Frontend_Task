import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="btn btn-secondary"
                style={{ padding: '0.5rem' }}
            >
                <ChevronLeft size={20} />
            </button>

            <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#64748b' }}>
                Page <span style={{ color: '#0f172a', fontWeight: 600 }}>{currentPage}</span> of <span style={{ color: '#0f172a', fontWeight: 600 }}>{totalPages}</span>
            </span>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="btn btn-secondary"
                style={{ padding: '0.5rem' }}
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
};

export default Pagination;
