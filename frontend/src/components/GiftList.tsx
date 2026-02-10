import type { Gift } from "../interface/Interface";
import { Menu } from "./Menu";
import { useEffect, useState } from "react";


export function GiftList() {
    const [gifts, setGifts] = useState<Gift[]>([]);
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

    return (
        <>
            <Menu></Menu>
            <div className="table-container">
                <h2>🎁 Gift List</h2>
                {gifts.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#666', padding: '2rem' }}>
                        No gifts found. Add one to get started!
                    </p>
                ) : (
                    <table>
                        <tbody>
                            { 
                                gifts?.map((gift: Gift) => ( 
                                    <tr key={gift.id}> 
                                        <td><strong>{gift.nev}</strong></td> 
                                        <td>{gift.leiras || 'N/A'}</td> 
                                        <td>💰 ${gift.ar}</td> 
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