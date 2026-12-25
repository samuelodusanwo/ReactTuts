import colorNames from 'colornames'


const InputColor = ({ colorValue, setHexValue, setColorValue, isDarkText, setIsDarkText }) => (
    <form className="inputColor" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="inputColor"></label>
        <input 
            id="inputColor"
            type="text" 
            autoFocus
            value={colorValue}
            placeholder="Add color name"
            onChange={(e) => {
                setColorValue(e.target.value);
                setHexValue(colorNames(e.target.value));
            }}
        />
        <button
            type='button '
            onClick={() => setIsDarkText(!isDarkText)}
        >
            Toggle text color
        </button>
    </form>
)

export default InputColor;