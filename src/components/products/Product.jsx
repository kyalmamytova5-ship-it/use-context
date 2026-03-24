import React, { useContext } from 'react'
import { ProductContext } from '../../context/ProductContext'

const Product = () => {
    const product= useContext(ProductContext)
  return (
    <div>
        <h1>Product:{product}</h1>
    </div>
  )
}

export default Product