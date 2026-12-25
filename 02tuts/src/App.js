import { useState } from 'react';
import ColorBox from "./ColorBox";
import InputColor from "./InputColor";


const App = () => {
    const [colorValue, setColorValue] = useState()
    const [hexValue, setHexValue] = useState()
    const [isDarkText, setIsDarkText] = useState();

  return (
    <section className='App'>
      <ColorBox
          colorValue={colorValue}
          setHexValue={setHexValue}
          hexValue={hexValue}
          isDarkText={isDarkText}
          setIsDarkText={setIsDarkText}
      />
      <InputColor
          colorValue={colorValue}
          setColorValue={setColorValue}
          setHexValue={setHexValue}
          isDarkText={isDarkText}
          setIsDarkText={setIsDarkText}
      />
    </section>
  );
}

export default App;
