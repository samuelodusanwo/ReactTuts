import { useState, useEffect } from 'react';
import Header from './Header';
import SearchForm from './SearchForm';
import AddItem from './AddItem';
import Content from './Content';
import Footer from './Footer';

function App() {

      const [items, setItems] = useState(JSON.parse(localStorage.getItem('shoppingList')) || []);
      const [newItem, setNewItem] = useState('');
      const [search, setSearch] = useState('');

      useEffect(() => {
        localStorage.setItem('shoppingList', JSON.stringify(items))
      }, [items])
      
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
