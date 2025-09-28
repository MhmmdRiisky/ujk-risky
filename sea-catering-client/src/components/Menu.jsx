import React from 'react';

function Menu() {
  const menuItems = [
    { id: 1, name: 'Grilled Salmon', description: 'Fresh salmon grilled to perfection', price: 25 },
    { id: 2, name: 'Seafood Paella', description: 'Traditional Spanish rice dish with seafood', price: 30 },
    { id: 3, name: 'Lobster Bisque', description: 'Creamy soup made with fresh lobster', price: 20 },
    { id: 4, name: 'Tuna Tartare', description: 'Raw tuna with avocado and citrus', price: 22 },
  ];

  return (
    <div className="menu">
      <h1>Our Menu</h1>
      <div className="menu-items">
        {menuItems.map(item => (
          <div key={item.id} className="menu-item">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
