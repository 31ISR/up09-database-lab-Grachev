const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (req, res) => {
    const sins = db
        .prepare('SELECT * FROM sins ORDER BY id')
        .all()
    res.json(sins)
})

router.post('/', (req, res) => {
    const name = String(req.body?.name ?? '').trim()
    if (!name) return res.status(400).json({ error: 'name обязателен' })

    const identity_id = Number(req.body.identity_id)
    if (!Number.isInteger(identity_id) || identity_id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }
    const identity = db.prepare('SELECT * FROM identities WHERE id = ?').get(identity_id)
    if (!identity) return res.status(404).json({ error: 'identity не найден' })

    const ego_id = Number(req.body.ego_id)
    if (!Number.isInteger(ego_id) || ego_id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }
    const ego = db.prepare('SELECT * FROM egos WHERE id = ?').get(ego_id)
    if (!ego) return res.status(404).json({ error: 'ego не найден' })

    const result = db.prepare('INSERT INTO sins (name, identity_id, ego_id) VALUES (?, ?, ?)').run(name, identity_id, ego_id)
    const tasks = db.prepare('SELECT * FROM sins WHERE id = ?').get(result.lastInsertRowid)
    res.status(201).json(tasks)
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }

    const tasks = db.prepare('SELECT * FROM sins WHERE id = ?').get(id)
    if (!tasks) return res.status(404).json({ error: 'sinner не найден' })
    res.json(tasks)
})

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'id должен быть положительным' })
    }

    const tasks = db.prepare('DELETE FROM sins WHERE id = ?').run(id)
    if (tasks.changes === 0) return res.status(404).json({ error: 'sinner не найден' })
    res.status(204).end()
})

module.exports = router