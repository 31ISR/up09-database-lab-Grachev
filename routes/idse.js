const express = require('express');
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    const idse = db
        .prepare('SELECT * FROM idse ORDER BY id')
        .all()
    res.json(idse)
})

router.post('/', (req, res) => {
    const title = String(req.body?.title ?? '').trim()
    if (!title) return res.status(400).json({ error: 'title обязателен' })

    const dangerlvl = String(req.body?.dangerlvl ?? '').trim()
    if (!dangerlvl) return res.status(400).json({ error: 'dangerlvl обязателен' })

    const keystatus = String(req.body?.keystatus ?? '').trim()
    if (!keystatus) return res.status(400).json({ error: 'keystatus обязателен' })

    const result = db.prepare('INSERT INTO idse (title, dangerlvl, keystatus) VALUES (?, ?, ?)').run(title, dangerlvl, keystatus)
    const ego = db.prepare('SELECT * FROM idse WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json(ego)
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }

    const tasks = db.prepare('SELECT * FROM idse WHERE id = ?').get(id)
    if (!tasks) return res.status(404).json({ error: 'ego не найден' })
    res.json(tasks)
})

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }

    const tasks = db.prepare('DELETE FROM idse WHERE id = ?').run(id)
    if (tasks.changes === 0) return res.status(404).json({ error: 'ego не найден' })
    res.status(204).end()
})

module.exports = router