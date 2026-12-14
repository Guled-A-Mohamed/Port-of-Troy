import { useEffect, useState } from "react"
import "./profiel.css"

function formatDatum(datum) {
    return new Date(datum).toLocaleDateString("nl-NL")
}

const ANNULEREN_TOT_DAGEN = 3 // annuleren kan tot 7 dagen voor aankomst

function vandaag() {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
}

function annuleerDeadline() {
    const d = vandaag()
    d.setDate(d.getDate() + ANNULEREN_TOT_DAGEN)
    return d
}

function Profiel() {
    const [user, setUser] = useState(null)
    const [reserveringen, setReserveringen] = useState([])
    const [message, setMessage] = useState("Laden...")

    useEffect(() => {
        async function loadProfiel() {
            try {
                const res = await fetch("/auth/profiel")
                const data = await res.json()
                if (res.ok) {
                    setUser(data.user)
                    setReserveringen(data.reserveringen)
                    setMessage("")
                } else {
                    setMessage(data.message)
                }
            } catch (err) {
                setMessage("Kan de server niet bereiken")
            }
        }
        loadProfiel()
    }, [])

    const annuleer = async (r) => {
        if (!window.confirm(`Reservering voor ${r.naam} annuleren?`)) return

        try {
            const res = await fetch(`/reserveringen/${r.id}`, { method: "DELETE" })
            const data = await res.json()
            alert(data.message)
            if (res.ok) {
                // haal de geannuleerde reservering uit de lijst, zonder de pagina te herladen
                setReserveringen(reserveringen.filter(item => item.id !== r.id))
            }
        } catch (err) {
            alert("Kan de server niet bereiken")
        }
    }

    if (!user) {
        return (
            <main className="profiel-container">
                <p>{message}</p>
            </main>
        )
    }

    const komend = reserveringen.filter(r => new Date(r.tot) >= vandaag())
    const verleden = reserveringen.filter(r => new Date(r.tot) < vandaag())

    const toonReservering = (r, kanAnnuleren) => (
        <li key={r.id}>
            <strong>{r.naam}</strong> ({r.plaats}, max {r.gasten} personen)<br />
            {formatDatum(r.vanaf)} t/m {formatDatum(r.tot)} ({r.nachten} nachten)<br />
            €{Number(r.prijs_per_nacht).toFixed(2)} per nacht, totaal €{Number(r.totaalprijs).toFixed(2)}
            {kanAnnuleren && (
                new Date(r.vanaf) > annuleerDeadline() ? (
                    <>
                        <br />
                        <button onClick={() => annuleer(r)}>Annuleren</button>
                    </>
                ) : (
                    <>
                        <br />
                        <small>Annuleren is niet meer mogelijk (minder dan {ANNULEREN_TOT_DAGEN} dagen voor aankomst)</small>
                    </>
                )
            )}
        </li>
    )

    return (
        <div className="profiel-container">
            <aside className="profiel-sidebar" aria-labelledby="profiel-title">
                <h2 id="profiel-title">Mijn profiel</h2>
                <ul className="profiel-gegevens">
                    <li>Naam: {user.voornaam} {user.achternaam}</li>
                    <li>Adres: {user.straat} {user.huisnummer}, {user.plaats}</li>
                    <li>Telefoon: {user.telefoonnummer}</li>
                    <li>Email: {user.email}</li>
                </ul>
            </aside>

            <div className="profiel-content">
                <section aria-labelledby="huidige-titel">
                    <h3 id="huidige-titel">Huidige boekingen</h3>
                    {komend.length === 0 ? (
                        <p>Je hebt geen huidige boekingen.</p>
                    ) : (
                        <ul className="profiel-reserveringen">
                            {komend.map(r => toonReservering(r, true))}
                        </ul>
                    )}
                </section>

                <section aria-labelledby="historie-titel">
                    <h3 id="historie-titel">Boekingsgeschiedenis</h3>
                    {verleden.length === 0 ? (
                        <p>Nog geen eerdere boekingen.</p>
                    ) : (
                        <ul className="profiel-reserveringen">
                            {verleden.map(r => toonReservering(r, false))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    )
}

export default Profiel