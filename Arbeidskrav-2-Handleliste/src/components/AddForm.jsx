import { useState } from "react"

function AddForm({ leggTil }) {
    const [navn, setNavn] = useState('')
    const [antall, setAntall] = useState('')
    const [feil, setFeil] = useState('')

    function handleSubmit(e) {
        e.preventDefault()

        if (!navn) {
            setFeil('Du må fylle inn varenavn.')
            return
        }

        if (!antall || Number(antall) < 1) {
            setFeil('Du må fylle inn et antall.')
            return
        }

        leggTil(navn, Number(antall))
        setNavn('')
        setAntall('')
        setFeil('')
    }

    return (
        <section>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Varenavn"
                    value={navn}
                    onChange={e => setNavn(e.target.value)}
                ></input>
                <input
                    type="number"
                    placeholder="Antall"
                    value={antall}
                    min="1"
                    onChange={e => setAntall(e.target.value)}
                ></input>
                <button type="submit">Legg til</button>
            </form>
            {feil && <p className="error">{feil}</p>}
        </section>
    )
}

export default AddForm