import { useEffect, useState } from "react"; 
import { Menu } from "./Menu"; 
import type { Gift } from "../interface/Interface";


export function GiftModify() {
    const [gifts, setGifts] = useState<Gift[]>([]);
    const [name, setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [price, setPrice] = useState<number>(0);
    const [inStock, setInStock] = useState<boolean>(true);
    const [packed, setPacked] = useState<boolean>(false);
    const [hibaNev, setHibaNev] = useState<string>("");
    const [hibaAr, setHibaAr] = useState<string>("");
    const [eredmeny, setEredmeny] = useState<string>("");
    const [selectedGiftId, setSelectedGiftId] = useState<number | null>(null);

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let ok = true;
        if(name.trim() === '') {
            setHibaNev("Gift name is required.");
            ok = false;
        }

        if(price === undefined || price <= 0) {
            setHibaAr("Gift price must be a positive number.");
            ok = false;
        }

        if(!ok) {
            return;
        }

        if(selectedGiftId === null) {
            setEredmeny("❌ No gift selected for modification.");
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/karacsonyiajandekok/${selectedGiftId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nev: name,
                    leiras: description,
                    ar: price,
                    keszleten: inStock,
                    becsomagolt: packed
                })
            });

            if(!response.ok) {
                setEredmeny("❌ Error modifying gift.");
                throw new Error("Error...");
            }

            const updatedGift: Gift = { id: selectedGiftId, nev: name, leiras: description, ar: price, keszleten: inStock, becsomagolt: packed };
            setGifts(gifts.map(gift => gift.id === selectedGiftId ? updatedGift : gift));
            setName("");
            setDescription("");
            setPrice(0);
            setInStock(true);
            setPacked(false);
            setSelectedGiftId(null);
            setEredmeny("✅ Gift modified successfully.");
            setHibaNev("");
            setHibaAr("");
        } catch (err) {
            setEredmeny("❌ Network error.");
            console.error(err);
        }
    };

    const handleGiftModify = (giftId: number) => {
        const gift = gifts.find(g => g.id === giftId);
        if (!gift) return; 
        setSelectedGiftId(gift.id); 
        setName(gift.nev); 
        setPrice(Number(gift.ar)); 
        setDescription(gift.leiras ?? ''); 
        setInStock(gift.keszleten ?? true); 
        setPacked(gift.becsomagolt ?? false);
        setEredmeny(''); 
        setHibaNev(''); 
        setHibaAr(''); 
    };

    return (
        <>
            <Menu></Menu>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1400px' }}>
                <div className="form-container">
                    <h2>✏️ Modify Gift</h2>
                    <form onSubmit={handleSubmit}>
                        <label> 
                            Gift Name: 
                            <input 
                                type="text" 
                                value={name} 
                                onChange={e => { 
                                    setName(e.target.value); 
                                    setHibaNev(''); 
                                }}
                                placeholder="Enter gift name"
                            /> 
                            {hibaNev && <span className="error-message">{hibaNev}</span>} 
                        </label> 
                        <br />
                        <label> 
                            Price: 
                            <input 
                                type="number" 
                                value={price} 
                                onChange={e => { 
                                    setPrice(Number(e.target.value)); 
                                    setHibaAr(''); 
                                }}
                                placeholder="Enter price"
                                step="0.01"
                            /> 
                            {hibaAr && <span className="error-message">{hibaAr}</span>} 
                        </label> 
                        <br />
                        <label> 
                            Description: 
                            <input 
                                type="text" 
                                value={description} 
                                onChange={e => setDescription(e.target.value)}
                                placeholder="Enter description"
                            /> 
                        </label> 
                        <br />
                        <label> 
                            Stock Status: 
                            <select value={inStock ? "in stock" : "out of stock"} 
                                onChange={e => setInStock(e.target.value === "in stock")}
                            > 
                                <option value="in stock">✓ In Stock</option> 
                                <option value="out of stock">✗ Out of Stock</option> 
                            </select> 
                        </label> 
                        <br />
                        <label> 
                            Package Status: 
                            <select value={packed ? "packed" : "not packed"}
                                onChange={e => setPacked(e.target.value === "packed")}
                            > 
                                <option value="packed">📦 Packed</option> 
                                <option value="not packed">📭 Not Packed</option>
                            </select> 
                        </label> 
                        <br />
                        <button type="submit">✏️ MODIFY GIFT</button>
                    </form>
                    {eredmeny && (
                        <div className={eredmeny.includes('✅') ? 'success-message' : 'error-message-box'}>
                            {eredmeny}
                        </div>
                    )}
                </div>

                <div>
                    <h2>📋 Modify Gift</h2>
                        <table> 
                            <tbody> 
                                { 
                                    gifts?.map((gift: Gift) => ( 
                                        <tr key={gift.id} style={{ cursor: 'pointer', backgroundColor: selectedGiftId === gift.id ? '#f0e6ff' : 'inherit' }}> 
                                            <td><strong>{gift.nev}</strong></td>
                                            <td>{gift.leiras}</td>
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
                                            <td> 
                                                <button 
                                                    className="btn-modify"
                                                    onClick={() => handleGiftModify(gift.id)}
                                                    type="button"
                                                >
                                                    ✏️ MODIFY
                                                </button> 
                                            </td> 
                                        </tr> 
                                    )) 
                                } 
                            </tbody> 
                        </table>
                </div>
            </div>
        </>
    )
}
    