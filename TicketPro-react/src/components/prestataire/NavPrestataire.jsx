import { Link } from 'react-router-dom';
import { Navbar, Container, Nav } from 'react-bootstrap';

function NavPrestataire() {
  
  return (
    
    <>
      <Navbar expand="lg" className="bg-white shadow-sm mb-4 border-b border-purple-100">
        <Container className="max-w-7xl">
          <Navbar.Brand 
            as={Link} 
            to="/prestataire" 
            className="text-2xl font-bold text-purple-800 hover:text-purple-600 transition-colors"
          >
            Espace<span className="text-purple-600">Preastataire</span>
          </Navbar.Brand>
          
          <Navbar.Toggle 
            aria-controls="basic-navbar-nav" 
            className="border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto items-center gap-1">
              <Nav.Link 
                as={Link} 
                to="/prestataire" 
                className="px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors font-medium"
              >
                Accueil
              </Nav.Link>
              
              <Nav.Link 
                as={Link} 
                to="/prestataire/create-ticket" 
                className="px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors font-medium"
              >
                Créer Ticket
              </Nav.Link>
              
              <Nav.Link 
                as={Link} 
                to="/prestataire/tickets" 
                className="px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors font-medium"
              >
                Mes Tickets
              </Nav.Link>
              
              <Nav.Link 
                as={Link} 
                to="/prestataire/profile" 
                className="px-4 py-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors font-medium"
              >
                Profil
              </Nav.Link>
              
              {/* Optionnel : Bouton de déconnexion avec style différent */}
              <Nav.Link 
                as={Link} 
                to="/logout" 
                className="ml-2 px-4 py-2 bg-purple-600 text-white hover:bg-purple-700 rounded-lg transition-colors font-medium shadow-sm hover:shadow-md"
              >
                Déconnexion
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default NavPrestataire;