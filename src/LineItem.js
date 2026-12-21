import { FaTrashAlt } from 'react-icons/fa';

const LineItem = ({ item, handleChange, handleDelete }) => (
        <>
            <li className="item">
                <input 
                    id={item.id}
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => handleChange(item.id)}
                />
                <label
                    htmlFor={item.id}
                    style={(item.checked) ? {textDecoration: "line-through"} : null}
                    onDoubleClick={() => handleChange(item.id)}
                >
                    {item.item}
                </label>
                <FaTrashAlt 
                    onClick={() => handleDelete(item.id)}
                    role="button"
                />
            </li>
        </>
)

export default LineItem;