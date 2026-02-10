import { useEffect, useState } from 'react';
import { Alert, Badge, Card, Spinner, Table } from 'react-bootstrap';
import type { Gift } from '../../interface/Interface';
import './karacsonyi-ajandekok.scss';

export function KaracsonyiAjandekokComponent() {
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadGifts = async () => {
      try {
        const response = await fetch('http://localhost:3000/karacsonyiajandekok');
        if (!response.ok) {
          throw new Error(`Hiba: ${response.status}`);
        }
        const data: Gift[] = await response.json();
        setGifts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Ismeretlen hiba');
      } finally {
        setLoading(false);
      }
    };

    loadGifts();
  }, []);

  return (
    <div className="gift-section">
      <Card className="gift-card">
        <Card.Body>

          {loading && (
            <div className="gift-loading">
              <Spinner animation="border" role="status" />
              <span>Betöltés...</span>
            </div>
          )}

          {error && <Alert variant="danger">{error}</Alert>}

          {!loading && !error && (
            <>
              <section id="table-list" className="gift-list-block">
                <h2>Ajándékok táblázatban</h2>
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Név</th>
                      <th>Leírás</th>
                      <th>Ár</th>
                      <th>Készleten</th>
                      <th>Becsomagolt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gifts.map((gift, index) => (
                      <tr key={gift.id}>
                        <td>{index + 1}</td>
                        <td>{gift.nev}</td>
                        <td>{gift.leiras || '—'}</td>
                        <td>{gift.ar} Ft</td>
                        <td>
                          <Badge bg={gift.keszleten ? 'success' : 'secondary'}>
                            {gift.keszleten ? 'Igen' : 'Nem'}
                          </Badge>
                        </td>
                        <td>
                          <Badge bg={gift.becsomagolt ? 'primary' : 'warning'}>
                            {gift.becsomagolt ? 'Igen' : 'Nem'}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </section>

              <section id="ordered-list" className="gift-list-block">
                <h2>Számozott lista</h2>
                <ol className="gift-ordered-list">
                  {gifts.map((gift) => (
                    <li key={`ordered-${gift.id}`}>
                      <span className="gift-name">{gift.nev}</span>
                      <span className="gift-meta">
                        {gift.ar} Ft • {gift.keszleten ? 'Készleten' : 'Nincs készleten'}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            </>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
