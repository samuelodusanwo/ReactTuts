import LineItem from "./LineItem";

const ListItem = ({ items, handleChange, handleDelete }) => (
    <>
        <ul>
            {items.map(item => (
                <LineItem 
                    key={item.id}
                    item={item} 
                    handleChange={handleChange}
                    handleDelete={handleDelete}
                />
            ))}
        </ul>
    </>
)

export default ListItem;