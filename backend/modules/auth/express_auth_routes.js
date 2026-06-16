const { Router } = require('express')

const auth_router = Router() 
const { new_candidate, password_are_equal, IncorrectCandidate } = require('./auth.js')
const { save_candidate, fetch_member } = require('./mysql_auth.js')

auth_router.post('/auth/registration', async (req, res) => {
	try {
		const { email, password } = req.body

		let candidate = await new_candidate(email, password)

		if (candidate instanceof IncorrectCandidate)
			return res.status(400).send(candidate.err)

		const inserted_id = await save_candidate(candidate)

		req.session.user = { 
            userId: inserted_id, 
            email: candidate.email 
        }
		
		req.session.save((err) => {
            if (err)
				return res.status(500).send("session error")

            return res.status(200).send("true")
        })

	} catch (error) {
		if (error.code === 'ER_DUP_ENTRY')
			return res.status(400).send("a user with this login or email already exists")

		return res.status(500).send("application error")
	}
})

auth_router.post('/auth/login', async (req, res) => {
	try {
		const { email, password } = req.body

		let member = await fetch_member(email, password)

		if (!member.ok)
			return res.status(400).send(member.message)

		member = member.member
		const password_check = await password_are_equal(member.password, password)
		
		if (!password_check) {
			return res.status(400).send("incorrect login or password")
		}

		req.session.user = { 
            userId: member.id, 
            email: member.email 
        }

		req.session.save((err) => {
            if (err)
				return res.status(500).send("session error")

            return res.status(200).send("true")
        })
	} catch (error) {
		if (error.code === 'ER_DUP_ENTRY')
			return res.status(400).send("a user with this login or email already exists")

		return res.status(500).send("application error")
	}
})

auth_router.get('/auth/logout', async (req, res) => {
	try {
		req.session.destroy((err) => {
			if (err) {
				console.error('Logout error:', err)
				return res.status(500).send("logout error")
			}
			
			res.clearCookie('connect.sid')
			
			return res.status(200).send("true");
		})
	} catch (error) {
		if (error.code === 'ER_DUP_ENTRY')
			return res.status(400).send("a user with this login or email already exists")

		return res.status(500).send("application error")
	}
})

module.exports = { auth_router }