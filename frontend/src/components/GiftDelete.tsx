import { useEffect, useState } from "react"; 
import { Menu } from "./Menu"; 
import type { Gift } from "../interface/Interface";

export function GiftDelete() {
    const [gifts, setGifts] = useState<Gift[]>([]);
    const [deleteError, setDeleteError] = useState<string>("");
    useEffect(() => { 
        const loadGifts = async () => { 
            try {
                const response = await fetch("http://localhost:3000/karacsonyiajandekok"); 
                if(!response.ok) { 
                    throw new Error("Error..."); 
                }
                const data: Gift[] = await response.json();
                setGifts(data);
            } catch (err) { 
                console.error(err); 
            }
        } 
        loadGifts(); 
    }, []);

    const handleDelete = async (id: number) => {
        setDeleteError(''); 
        if(!Number.isInteger(id) || id <= 0) { 
            setDeleteError('Invalid gift ID'); 
            return; 
        } 
        try {
            const response = await fetch(`http://localhost:3000/karacsonyiajandekok/${id}`, {
                method: "DELETE"
            });
             if (!response.ok) { 
                throw new Error("Failed to delete gift."); 
            } 
            setGifts(gifts.filter(gift => gift.id !== id)); 
        } catch (err) { 
            console.error(err); 
        } 
    }; 

    return (
        <>
            <Menu></Menu>
            <div className="table-container">
                <h2>🗑️ Delete Gift</h2>
                {deleteError && <div className="error-message-box">{deleteError}</div>}
                {gifts.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
                        No gifts to delete.
                    </p>
                ) : (
                    <table> 
                        <tbody> 
                            { 
                                gifts?.map((gift: Gift) => ( 
                                    <tr key={gift.id}> 
                                        <td><strong>{gift.nev}</strong></td> 
                                        <td>💰 ${gift.ar}</td> 
                                        <td>{gift.leiras || 'N/A'}</td> 
                                        <td>
                                            <span className={`status-badge ${gift.keszleten ? 'status-in-stock' : 'status-out-of-stock'}`}>
                                                {gift.keszleten ? '✓ In Stock' : '✗ Out of Stock'}
                                            </span>
                                        </td> 
                                        <td>
                                            <span className={`status-badge ${gift.becsomagolt ? 'status-packed' : 'status-unpacked'}`}>
                                                {gift.becsomagolt ? '📦 Packed' : '📭 Not Packed'}
                                            </span>
                                        </td>
                                        <td> 
                                            <button 
                                                className="btn-delete"
                                                onClick={() => handleDelete(gift.id)}
                                            >
                                                🗑️ DELETE
                                            </button> 
                                        </td> 
                                    </tr> 
                                )) 
                            } 
                        </tbody> 
                    </table>
                )}
            </div>
        </>
    )

}