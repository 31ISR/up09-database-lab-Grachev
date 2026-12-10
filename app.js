const express = require("express")
const egosRoutes = require('./routes/egos')
const identitiesRoutes = require('./routes/identities')
const sinnersRoutes = require('./routes/sinners')

const app = express()

app.use(express.json())

app.use((req, res, next) => {
    const startedAt = new Date()

    res.on("finish", () => {
        console.log(
            `${startedAt.toISOString()} - ${req.method} ${req.originalUrl}`,
        )
    })

    next()
})

app.get("/api", (req, res) => {
    res.json({ message: "Service is healthy" })
})

app.use('/api/egos', egosRoutes)
app.use('/api/identities', identitiesRoutes)
app.use('/api/sinners', sinnersRoutes)

app.use((req, res) => {
    res.status(404).json({ error: `Маршрут ${req.originalUrl} не найден` })
})

app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ error: "Внутренняя ошибка сервера" })
})

module.exports = app