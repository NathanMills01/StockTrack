import './App.css';

function App() {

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
        <p>Total Products: 0</p>
        </div>
        <div className='stat-card'>
        <p>low stock items: 0</p>
        </div>

        </div>

      </section>
    </main>
  )
}

export default App
