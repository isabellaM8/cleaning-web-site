// importar las rutas
import { Route } from 'react-router-dom' 
import Header from './Layout/header.jsx'
import Footer from './Layout/footer.jsx'
import Nav from './Layout/nav.jsx'

function App() {
  return (
    <div>
      <Header />
      <Nav />
      <Route path="/" exact>
        <h2>Bienvenido a la pagina de limpieza</h2>
      </Route>
      <Route path="/contactos">
        <h2>Contactos</h2>
      </Route>
      <Footer />
    </div>
  )
}
export default App
