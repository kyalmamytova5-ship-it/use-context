
import './App.css';
import MainProduct from './components/products/MainProduct';
import MainUser from './components/users/MainUser';
import React from 'react';
import Product from './components/products/Product';
import { ProductContext } from './context/ProductContext';
import { UserContext } from './context/UseContext';

function App() {
  return (
    <div className="App">
      <UserContext.Provider value ='John Doe'>
        <ProductContext.Provider value='Hello World'>
          <MainUser/>
          <MainProduct/>
        </ProductContext.Provider>
      </UserContext.Provider>
    </div>
  );
}

export default App;
