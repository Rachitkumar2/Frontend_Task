import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    useEffect(() => {
        const handler = setTimeout(() => {
            onSearch(query);
        }, 500); 

        return () => {
            clearTimeout(handler);
        };
    }, [query, onSearch]);

    return (
        <div style={{ position: 'relative', maxWidth: '400px', width: '100%' }}>
            <Search
                size={20}
                style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#94a3b8'
                }}
            />
            <input
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ width: '100%', paddingLeft: '40px' }}
            />
        </div>
    );
};

export default SearchBar;
