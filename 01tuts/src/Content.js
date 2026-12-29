import ListItem from './ListItem';


const Content = ({ items, handleChange, handleDelete }) => {
    
    return (
        <>
            {items.length ? (
                <ListItem 
                    items={items} 
                    handleChange={handleChange} 
                    handleDelete={handleDelete} 
                />
            ) : (
                <p style={{ margin: "5rem" }}> Your Item is empty!!! </p>
            )}
        </> 
    )
}

export default Content;