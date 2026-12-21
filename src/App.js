import './App.css';
import { useState } from 'react';
import Header from './Header';
import SearchForm from './SearchForm';
import AddItem from './AddItem';
import Content from './Content';
import Footer from './Footer';

function App() {

  const [items, setItems] = useState(JSON.parse(localStorage.getItem('shoppingList')) || [])
      const [newItem, setNewItem] = useState()
      const [search, setSearch] = useState('')
      const setAndSaveItem = (newItems) => {
          setItems(newItems)
          localStorage.setItem("shoppingList", JSON.stringify(newItems))
      }
      
      const handleChange = (id) => {
          const listItems = items.map(item => item.id === id ? {...item, checked: !item.checked} : item)
          setAndSaveItem(listItems);
          console.log("Clicked")
      }
  
      const handleDelete = (id) => {
          const listItems = items.filter(item => item.id !== id)
          setAndSaveItem(listItems)
          console.log(`Deleting item ${id}!!!`)
      };

      const addItem = (item) => {
          const id = items.length ? items[items.length - 1].id + 1 : 1;
          const myNewItem = {id, checked: false, item}
          const listItems = [...items, myNewItem]
          setAndSaveItem(listItems)
      }

      const handleSubmit = (e) => {
        e.preventDefault()

        if (!newItem) return;
        addItem(newItem)
        setNewItem('')
      }

      console.log([items])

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
        <Content 
          items={items.filter(item => (item.item?.toLowerCase()).includes(search.toLowerCase()))}
          handleChange={handleChange}
          handleDelete={handleDelete}
        />
        <Footer
          length={items.length}
        />
      </div>
    );
}

export default App;
