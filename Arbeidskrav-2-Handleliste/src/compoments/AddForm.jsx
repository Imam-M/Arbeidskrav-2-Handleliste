import { useState } from "react"

function AddForm({ leggTil }) { 
    //status for inputfelt og feilmeldinger
    const [navn, setNavn] = useState('')
    const [antall, setAntall] = useState('')
    const [feil, setFeil] = useState('')

    function handleSubmit(e) {
        e.preventDefault()

        //sjekker at begge felt er fylt
        if (!navn) {
            setFeil('Du må fylle inn varenavn.')
            return
        }

        if (!antall || Number(antall) < 1) {
            setFeil('Du må fylle inn et antall.')
            return
        }

        leggTil(navn, Number(antall))
    }

    return (
        <section>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Egg..."
                    value={navn}
                    onChange={e => setNavn(e.target.value)}
                ></input>
                <input
                    type="number"
                    placeholder="1"
                    value={antall}
                    min="1"
                    onChange={e => setAntall(e.target.value)}
                ></input>
                <button type="submit">Legg til</button>
            </form>
            {/* viser feilmeldingen */}
            {feil && <p className="error">{feil}</p>}
        </section>
    )
}

export default AddForm