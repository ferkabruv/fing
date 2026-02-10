import { Menu } from "./Menu";
import { useState } from "react";


export function GiftAdd() {
    const [name, setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [price, setPrice] = useState<number>(0);
    const [inStock, setInStock] = useState<boolean>(true);
    const [packed, setPacked] = useState<boolean>(false);
    const [hibaNev, setHibaNev] = useState<string>("");
    const [hibaAr, setHibaAr] = useState<string>("");
    const [eredmeny, setEredmeny] = useState<string>("");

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


        const newGift = {
            nev: name,
            leiras: description,
            ar: price,
            keszleten: inStock,
            becsomagolt: packed
        };

        try {
            const response = await fetch("http://localhost:3000/karacsonyiajandekok", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newGift)
            });

            if(!response.ok) {
                setEredmeny("❌ Error adding gift.");
                throw new Error("Error..."); 
            }

            const createdGift = await response.json();
            console.log("Gift added:", createdGift);
            setName("");
            setDescription("");
            setPrice(0);
            setInStock(true);
            setPacked(false);
            setEredmeny("✅ Gift added successfully.");
        } catch (err) {
            setEredmeny("❌ Network error.");
            console.error(err);
        }
    };

    return (
        <>
            <Menu></Menu>
            <div className="form-container">
                <h2>🎁 Add New Gift</h2>
                <form onSubmit={handleSubmit}>
                    <label>
                        Gift Name:
                        <input 
                            type="text" 
                            value={name} 
                            onChange={(e) => { 
                                setName(e.target.value);  
                                setHibaNev(''); 
                            }} 
                            placeholder="Enter gift name"
                        />
                        {hibaNev && <span className="error-message">{hibaNev}</span>}
                    </label>
                    <br />
                    <label>
                        Description:
                        <input 
                            type="text" 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter gift description (optional)"
                        />
                    </label>
                    <br />
                    <label>
                        Price:
                        <input 
                            type="number" 
                            value={price} 
                            onChange={(e) => { 
                                setPrice(parseFloat(e.target.value)); 
                                setHibaAr(''); 
                            }}
                            placeholder="Enter price"
                            step="0.01"
                        />
                        {hibaAr && <span className="error-message">{hibaAr}</span>}
                    </label>
                    <br />
                    <label>
                        <input 
                            type="checkbox" 
                            checked={inStock} 
                            onChange={(e) => setInStock(e.target.checked)} 
                        />
                        In Stock
                    </label>
                    <br />
                    <label>
                        <input 
                            type="checkbox" 
                            checked={packed} 
                            onChange={(e) => setPacked(e.target.checked)} 
                        />
                        Packed
                    </label>
                    <br />
                    <button type="submit">🎉 ADD GIFT</button>
                </form>
                {eredmeny && (
                    <div className={eredmeny.includes('✅') ? 'success-message' : 'error-message-box'}>
                        {eredmeny}
                    </div>
                )}
            </div>
        </>
    )
}