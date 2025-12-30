import React from 'react';

const Categories = () => {
  const categories = [
    { id: 1, name: 'Electronics', color: '#FFE0B2' },
    { id: 2, name: 'Fashion', color: '#C5CAE9' },
    { id: 3, name: 'Home & Living', color: '#C8E6C9' },
    { id: 4, name: 'Books', color: '#F8BBD0' },
    { id: 5, name: 'Sports', color: '#B2EBF2' },
    { id: 6, name: 'Beauty', color: '#D1C4E9' },
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '40px' }}>Explore Our Categories</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {categories.map((cat) => (
          <div key={cat.id} style={{ 
            backgroundColor: cat.color, 
            height: '150px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            borderRadius: '12px',
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#333',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}>
            {cat.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;