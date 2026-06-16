const bcrypt = require('bcryptjs');


class Candidate {
	constructor(email, password) {
		this.email = email
		this.password = password
	}
}

class IncorrectCandidate {
	constructor(err) {
		this.err = err
	}
}

class Member {
	constructor(id, email, password) {
		this.id = id
		this.email = email
		this.password = password
	}
}

class IncorrectMember {
	constructor(err) {
		this.err = err
	}
}


const is_valid_email = (email) => email.includes('@') && email.includes('.')

const is_valid_password = (pswd) => {
    if (pswd.length < 8) return false
    return /^[a-zA-Z0-9]+$/.test(pswd)
}

const new_member = (id, eml, pswd) => {
	if (!is_valid_email(eml))
		return new IncorrectMember('email is not incorrect')

	return new Member(id, eml, pswd)
}

const new_candidate = async (eml, pswd) => {
	if (!is_valid_email(eml))
		return new IncorrectCandidate('email is not incorrect')

	if (!is_valid_password(pswd))
		return new IncorrectCandidate('password is not incorrect')

	return new Candidate(
		eml,
		await bcrypt.hash(pswd, 10)
	)
}

const password_are_equal = async (member_password, inner_password) => {
	return await bcrypt.compare(inner_password, member_password)
} 

module.exports = {new_member, new_candidate, password_are_equal, IncorrectCandidate}