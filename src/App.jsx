import { useState} from 'react'
import './App.css'
import CardList from './components/cardlist/cardlist.jsx'
import Card from './components/card/const.jsx'
function App() {

  const [search, setSearch] = useState("")
  const [books, setBooks] = useState([])
  const [savedbooks,setSavedbooks] = useState([])

  const searchButton = () =>{

     fetch(`https://openlibrary.org/search.json?q=${search}&limit=10`)
      .then((res) => res.json())
      .then((datos) => setBooks(datos.docs))

      
  }



 console.log(savedbooks)
 
  return (
    <>

      <input type='text' placeholder='Busca un libro' value={search} onChange={(e) => setSearch(e.target.value)} />
      <button onClick={searchButton}>Buscar</button>
      <CardList books={books} onSave={setSavedbooks}/>  
      <h1>Libros guardados:</h1>
      <div> {savedbooks.map((book) => (<Card book={book} key={book.key} />))}</div>

    </>
  )
}

export default App
