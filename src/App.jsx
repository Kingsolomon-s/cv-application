import Navbar from './components/navbar/navbar.jsx';
import { Fragment, useState } from 'react';
import './App.css';
import InputContainer from './components/input-container/input-container.jsx';

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <Fragment>
      <Navbar />
      <InputContainer />
    </Fragment>
  );
}
export default App;
