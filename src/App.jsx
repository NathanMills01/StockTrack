import { useState } from 'react'
import './App.css'

const starterProducts = [
  { id: 1, name: 'USB Keyboard', quantity: 25 },
  { id: 2, name: 'Wireless Mouse', quantity: 12 },
  { id: 3, name: 'HDMI Cable', quantity: 4 },
]

function App() {
  // products is the list React remembers. setProducts will change that list later.
  // Nothing on the page reads them yet, so the checker is told to allow that.
  // eslint-disable-next-line no-unused-vars
  const [products, setProducts] = useState(starterProducts)

  const TotalProducts = (products.length);
  const LowStockCount = (products.filter(product => product.quantity < 5).length);

  console.log(products);

  return (
    //main basically tells the browser that this is an important section for users
    <main>
      <header>
      <h1>StockTrack</h1>
      <p>Simple inventory management for your business</p>
      </header>
      {/*Section is to group all of the important elements of the dashboard together*/}
      <section>
        <h2>Inventory Overview</h2>
        <div className='stats-container'>
        <div className='stat-card'>
        <p>Total Products: {TotalProducts}</p>
        </div>
        <div className='stat-card'>
        <p>low stock items: {LowStockCount}</p>
        </div>

        </div>

      </section>
    </main>
  )
}

export default App
