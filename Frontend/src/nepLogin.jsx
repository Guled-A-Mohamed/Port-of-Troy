import { useEffect, useState } from "react"

function NepLogin() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")
    const [user, setUser] = useState(null)

    useEffect(() => {
        async function checkLogin() {
            const res = await fetch("/auth/me")
            if (res.ok) {
                const data = await res.json()
                setUser(data.user)
            }
        }
        checkLogin()
    }, [])

    const submit = async (e) => {
        e.preventDefault()
        try {
            const res = await fetch("/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            })
            const data = await res.json()
            if (res.ok) {
                setUser(data.user)
                setMessage("")
            } else {
                setMessage(data.message)
            }
        } catch (err) {
            setMessage("Kan de server niet bereiken")
        }
    }

    const logout = async () => {
        await fetch("/auth/logout", { method: "POST" })
        setUser(null)
    }

    if (user) {
        return (
            <main>
                <p>Ingelogd als {user.voornaam}</p>
                <button onClick={logout}>Uitloggen</button>
            </main>
        )
    }

    return (
        <main>
            <h2>Nep inloggen</h2>
            {message && <p>{message}</p>}
            <form onSubmit={submit}>
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input type="password" placeholder="Wachtwoord" value={password} onChange={e => setPassword(e.target.value)} />
                <button type="submit">Inloggen</button>
            </form>
        </main>
    )
}

export default NepLogin