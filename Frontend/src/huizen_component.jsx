import React, { useEffect, useState } from "react";
import "./Huizen.css";

const VERBLIJF_NACHTEN = 4 // midweek: maandag t/m vrijdag

// Tijdelijke foto's van Lorem Picsum. Met de seed krijgt elk huis altijd dezelfde foto.
function fotoVoor(huis) {
    return `https://picsum.photos/seed/huis${huis.id}/600/450`
}

function formatDatum(d) {
    const jaar = d.getFullYear()
    const maand = String(d.getMonth() + 1).padStart(2, "0")
    const dag = String(d.getDate()).padStart(2, "0")
    return `${jaar}-${maand}-${dag}`
}

function toonDatum(datum) {
    return new Date(datum).toLocaleDateString("nl-NL", { day: "numeric", month: "short" })
}

function volgendeAankomst() {
    const d = new Date()
    const dagenTotMaandag = (1 - d.getDay() + 7) % 7
    d.setDate(d.getDate() + dagenTotMaandag)
    return d
}

function dagNa(datum) {
    const d = new Date(datum)
    d.setDate(d.getDate() + 1)
    return formatDatum(d)
}

function aantalNachten(van, tot) {
    const verschil = new Date(tot) - new Date(van)
    return Math.round(verschil / (1000 * 60 * 60 * 24))
}

export function Searchbar({ search, setSearch, setTerm }) {
    const zoek = (e) => {
        e.preventDefault()
        setTerm(search)
    }
    return (
        <form className="searchBox" onSubmit={zoek}>
            <input
                className="filter-input"
                placeholder="Zoek op naam..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="filter-button">Zoeken</button>
        </form>
    )
}

function Huizen() {
    const aankomst = volgendeAankomst()
    const vertrek = new Date(aankomst)
    vertrek.setDate(vertrek.getDate() + VERBLIJF_NACHTEN)
    const eersteAankomst = formatDatum(aankomst)

    const [search, setSearch] = useState("")
    const [huis, setHuizen] = useState([])
    const [term, setTerm] = useState("")
    const [locatie, setLocatie] = useState("")
    const [van, setVan] = useState(eersteAankomst)
    const [tot, setTot] = useState(formatDatum(vertrek))
    const [bericht, setBericht] = useState(null) // { tekst, gelukt }

    useEffect(() => {
        async function loadhuizen() {
            try {
                const res = await fetch('/huizen')
                const data = await res.json()
                setHuizen(data)
            }
            catch (err) { console.log(err) }
        }
        loadhuizen()
    }, [])

    const changeVan = (e) => {
        const nieuweVan = e.target.value
        setVan(nieuweVan)
        if (tot <= nieuweVan) {
            setTot(dagNa(nieuweVan))
        }
    }

    const changeTot = (e) => {
        setTot(e.target.value)
    }

    const boek = async (thing) => {
        if (!window.confirm(`${thing.naam} boeken van ${toonDatum(van)} t/m ${toonDatum(tot)}?`)) return

        try {
            const res = await fetch("/reserveringen", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ huis_id: thing.id, van, tot })
            })
            const data = await res.json()
            setBericht({ tekst: data.message, gelukt: res.ok })
        } catch (err) {
            setBericht({ tekst: "Kan de server niet bereiken", gelukt: false })
        }
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    const nachten = aantalNachten(van, tot)

    const locaties = [...new Set(huis.map(thing => thing.plaats))]
    const filtered = huis.filter(thing =>
        thing.naam.toLowerCase().includes(term.toLowerCase()) &&
        (locatie === "" || thing.plaats === locatie)
    )

    return (
        <main className="huizen-pagina">
            <h1 className="huizen-titel">Boek je verblijf</h1>

            <div className="huizen-filters">
                <label className="filter-veld">
                    <span>Locatie</span>
                    <select className="filter-input" value={locatie} onChange={e => setLocatie(e.target.value)}>
                        <option value="">Alle locaties</option>
                        {locaties.map(plaats => (
                            <option key={plaats} value={plaats}>{plaats}</option>
                        ))}
                    </select>
                </label>

                <label className="filter-veld">
                    <span>Aankomst</span>
                    <input className="filter-input" type="date" value={van} min={eersteAankomst} onChange={changeVan} />
                </label>

                <label className="filter-veld">
                    <span>Vertrek</span>
                    <input className="filter-input" type="date" value={tot} min={dagNa(van)} onChange={changeTot} />
                </label>

                <div className="filter-veld filter-zoek">
                    <span>Naam</span>
                    <Searchbar search={search} setSearch={setSearch} setTerm={setTerm} />
                </div>
            </div>

            {bericht && (
                <div className={`huizen-bericht ${bericht.gelukt ? "gelukt" : "fout"}`}>
                    {bericht.tekst}
                    <button className="bericht-sluiten" onClick={() => setBericht(null)}>×</button>
                </div>
            )}

            {filtered.length === 0 ? (
                <p className="huizen-leeg">Geen huizen gevonden.</p>
            ) : (
                <div className="huizen-grid">
                    {filtered.map((thing) => (
                        <article key={thing.id} className="huis-kaart">
                            <img
                                className="huis-foto"
                                src={fotoVoor(thing)}
                                alt={thing.naam}
                                loading="lazy"
                            />

                            <div className="huis-inhoud">
                                <h2 className="huis-naam">{thing.naam}</h2>
                                <p className="huis-plaats">{thing.plaats}</p>

                                <p className="huis-gasten">👥 max {thing.gasten} personen</p>

                                <p className="huis-datums">
                                    {toonDatum(van)} – {toonDatum(tot)} · {nachten} {nachten === 1 ? "nacht" : "nachten"}
                                </p>

                                <div className="huis-onderkant">
                                    <div className="huis-prijs">
                                        <span className="prijs-totaal">€{(thing.prijs * nachten).toFixed(2)}</span>
                                        <span className="prijs-nacht">€{Number(thing.prijs).toFixed(2)} per nacht</span>
                                    </div>
                                    <button className="boek-knop" onClick={() => boek(thing)}>Boek</button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </main>
    )
}
export default Huizen