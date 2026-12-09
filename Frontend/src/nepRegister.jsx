import { useState } from "react"

function NepRegister() {
    const [form, setForm] = useState({
        voornaam: "", achternaam: "", straat: "", huisnummer: "",
        stad: "", telefoonnummer: "", email: "", password: "", passwordConfirm: ""
    })
    const [message, setMessage] = useState("")

    const change = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const submit = async (e) => {
        e.preventDefault()
        try {
            const res = await fetch("/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            })
            const data = await res.json()
            setMessage(data.message)
        } catch (err) {
            setMessage("Kan de server niet bereiken")
        }
    }

    return (
        <main>
            <h2>Nep registreren</h2>
            {message && <p>{message}</p>}
            <form onSubmit={submit}>
                <input name="voornaam" placeholder="Voornaam" value={form.voornaam} onChange={change} />
                <input name="achternaam" placeholder="Achternaam" value={form.achternaam} onChange={change} />
                <input name="straat" placeholder="Straat" value={form.straat} onChange={change} />
                <input name="huisnummer" placeholder="Huisnummer" value={form.huisnummer} onChange={change} />
                <input name="stad" placeholder="Stad" value={form.stad} onChange={change} />
                <input name="telefoonnummer" type="tel" placeholder="Telefoonnummer" value={form.telefoonnummer} onChange={change} />
                <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} />
                <input name="password" type="password" placeholder="Wachtwoord" value={form.password} onChange={change} />
                <input name="passwordConfirm" type="password" placeholder="Wachtwoord bevestigen" value={form.passwordConfirm} onChange={change} />
                <button type="submit">Registreren</button>
            </form>
        </main>
    )
}

export default NepRegister