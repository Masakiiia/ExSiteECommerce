import HomePage from './pages/HomePage'
import "./index.css"
import {useState} from "react";

export default function App() {
  const [searchText, setSearchText] = useState('')
  return <HomePage search={searchText} setSearch={setSearchText} />;
}