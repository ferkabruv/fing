import type { CSSProperties } from 'react';
import { Nav } from 'react-bootstrap';

const linkStyle: CSSProperties = {
  fontWeight: 600,
  letterSpacing: '0.02em',
  color: '#4B0082',
};

export function MenuComponent() {
  return (
    <Nav className="menu-nav justify-content-center" variant="pills">
      <Nav.Link href="#table-list" style={linkStyle}>
        Táblázat
      </Nav.Link>
      <Nav.Link href="#ordered-list" style={linkStyle}>
        Számozott lista
      </Nav.Link>
    </Nav>
  );
}
