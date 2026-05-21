import supertest from 'supertest'
import { app } from '../../src/app'
import { cleanDb } from '../helpers/db'

const request = supertest(app)

export { request, cleanDb }
