const express = require('express');
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    const identites = db
        .prepare('SELECT * FROM indet ORDER BY id')
        .all()
    res.json(identites)
})

router.post('/', (req, res) => {
    const title = String(req.body?.title ?? '').trim()
    if (!title) return res.status(400).json({ error: 'title обязателен' })

    const keyword = String(req.body?.keyword ?? '').trim()
    if (!keyword) return res.status(400).json({ error: 'keyword обязателен' })

    const keystatus = String(req.body?.keystatus ?? '').trim()
    if (!keystatus) return res.status(400).json({ error: 'keystatus обязателен' })

    const result = db.prepare('INSERT INTO indet (title, keyword, keystatus) VALUES (?, ?, ?)').run(title, keyword, keystatus)
    const identity = db.prepare('SELECT * FROM indet WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json(identity)
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }

    const tasks = db.prepare('SELECT * FROM indet WHERE id = ?').get(id)
    if (!tasks) return res.status(404).json({ error: 'ids не найден' })
    res.json(tasks)
})

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }

    const tasks = db.prepare('DELETE FROM indet WHERE id = ?').run(id)
    if (tasks.changes === 0) return res.status(404).json({ error: 'ids не найден' })
    res.status(204).end()
})

module.exports = router