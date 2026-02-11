const fs = require('fs')
const path = require('path')

const readData = fileName => {
	const data = fs.readFileSync(path.join(__dirname, '../data', fileName))
	return JSON.parse(data)
}

const writeData = (fileName, data) => {
	fs.writeFileSync(
		path.join(__dirname, '../data', fileName),
		JSON.stringify(data, null, 4),
	)
}

module.exports = { readData, writeData }
