/**
 * @description jest server
 * @author ljf
 */

const request = require('supertest')
const server = require('../src/app').callback()

module.exports = request(server)