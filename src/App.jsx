import React, { useState, useMemo } from 'react';
import { LayoutGrid, List, Plus } from 'lucide-react';
import ProductCard from './components/ProductCard';
import ProductTable from './components/ProductTable';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';
import ProductForm from './components/ProductForm';
import { PRODUCTS_DATA } from './utils/mockData';

function App() {
  const [products, setProducts] = useState(PRODUCTS_DATA);
  const [viewMode, setViewMode] = useState('grid'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const itemsPerPage = 6;

  
  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const currentProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  
  useMemo(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleSaveProduct = (product) => {
    if (editingProduct) {
      setProducts(products.map(p => p.id === product.id ? product : p));
    } else {
      setProducts([product, ...products]);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleDeleteProduct = (id) => {
    
  };

  return (
    <div>
      <header style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1>Product Management</h1>
          <button
            onClick={() => {
              setEditingProduct(null);
              setIsFormOpen(true);
            }}
            className="btn btn-primary"
            style={{ paddingLeft: '0.75rem', paddingRight: '1rem' }}
          >
            <Plus size={20} style={{ marginRight: '0.5rem' }} />
            Add Product
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <SearchBar onSearch={setSearchQuery} />

          <div style={{ display: 'flex', backgroundColor: '#e2e8f0', padding: '0.25rem', borderRadius: '0.5rem' }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '0.5rem',
                borderRadius: '0.25rem',
                backgroundColor: viewMode === 'grid' ? 'white' : 'transparent',
                color: viewMode === 'grid' ? '#4f46e5' : '#64748b',
                boxShadow: viewMode === 'grid' ? '0 1px 2px 0 rgb(0 0 0 / 0.05)' : 'none'
              }}
              aria-label="Grid view"
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{
                padding: '0.5rem',
                borderRadius: '0.25rem',
                backgroundColor: viewMode === 'list' ? 'white' : 'transparent',
                color: viewMode === 'list' ? '#4f46e5' : '#64748b',
                boxShadow: viewMode === 'list' ? '0 1px 2px 0 rgb(0 0 0 / 0.05)' : 'none'
              }}
              aria-label="List view"
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </header>

      <main>
        {filteredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#64748b' }}>
            <p>No products found matching "{searchQuery}"</p>
          </div>
        ) : (
          <>
            {viewMode === 'grid' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {currentProducts.map(product => (
                  <ProductCard key={product.id} product={product} onEdit={handleEditProduct} />
                ))}
              </div>
            ) : (
              <ProductTable products={currentProducts} onEdit={handleEditProduct} />
            )}

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        )}
      </main>

      {isFormOpen && (
        <ProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
