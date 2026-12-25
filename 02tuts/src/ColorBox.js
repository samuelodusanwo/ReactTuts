const ColorBox = ({ colorValue, hexValue, isDarkText }) => (
    <div 
        className="square"
        style={{
            background: colorValue,
            color: isDarkText ? "#000" : "#fff"
        }}
    >
        <p>{colorValue ? colorValue : 'Empty Value'}</p>
        <p>{hexValue ? hexValue : null}</p>
    </div>
)

export default ColorBox;