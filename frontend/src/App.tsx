import { Container } from 'react-bootstrap'
import './App.css'
import { HeaderComponent } from './components/header_component/HeaderComponent'
import { MenuComponent } from './components/menu_component/MenuComponent'
import { KaracsonyiAjandekokComponent } from './components/karacsonyi_ajandekok_component/KaracsonyiAjandekokComponent'
import { FooterComponent } from './components/footer_component/FooterComponent'

function App() {
  return (
    <div className="app-root">
      <Container className="py-4">
        <HeaderComponent />
        <MenuComponent />
        <KaracsonyiAjandekokComponent />
        <FooterComponent />
      </Container>
    </div>
  )
}

export default App
