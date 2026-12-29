import { useState, useEffect } from 'react';
import Header from './Header';
import SearchForm from './SearchForm';
import AddItem from './AddItem';
import Content from './Content';
import Footer from './Footer';

function App() {

      const API_URL= 'http://localhost:3500/items'

      const [items, setItems] = useState([]);
      const [newItem, setNewItem] = useState('');
      const [search, setSearch] = useState('');
      const [fetchError, setFetchError] = useState(null);
      const [isLoading, setIsLoading] = useState(true);

      useEffect(() => {
        const fetchItems = async () => {
          try {
            const res = await fetch(API_URL)
            if (!res.ok) throw new Error("Did not receive expected data")

            const data = await res.json()

            console.log("Active data available.....", data)
            setItems(data) 
            setFetchError(null)
          } catch (err) {
            setFetchError(err.message)
          } finally {
            setIsLoading(false)
          }
        }
        
        (async () => await fetchItems())();
      }, [])
      
      const handleChange = (id) => {
          const listItems = items.map(item => item.id === id ? {...item, checked: !item.checked} : item)
          setItems(listItems);
          console.log("Clicked")
      }
  
      const handleDelete = (id) => {
          const listItems = items.filter(item => item.id !== id)
          setItems(listItems)
          console.log(`Deleting item ${id}!!!`)
      };

      const addItem = (item) => {
          const id = items.length ? items[items.length - 1].id + 1 : 1;
          const myNewItem = {id, checked: false, item}
          const listItems = [...items, myNewItem]
          setItems(listItems)
      }

      const handleSubmit = (e) => {
        e.preventDefault()

        if (!newItem) return;

        addItem(newItem)
        setNewItem('')
      }

    return (
      <div className="App">
        <Header title="Groceries List" />
        <AddItem 
          newItem={newItem}
          setNewItem={setNewItem}
          handleSubmit={handleSubmit}
        />
        <SearchForm
          search={search}
          setSearch={setSearch}
        />
        <main>
          {isLoading && <p>Loading Items...</p>}
          {fetchError && <p style={{color: 'red', fontSize: '20px'}}>{`Error Message: ${fetchError}`}</p>}
          {!fetchError && !isLoading && <Content 
            items={items.filter(item => (item.item?.toLowerCase()).includes(search.toLowerCase()))}
            handleChange={handleChange}
            handleDelete={handleDelete}
          />}
        </main>
        <Footer
          length={items.length}
        />
      </div>
    );
}

export default App;
