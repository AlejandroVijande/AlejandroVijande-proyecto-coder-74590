import { describe, it, before } from 'mocha'
import supertest from 'supertest'
import { expect } from 'chai'
import mongoose from 'mongoose'
import 'dotenv/config'

const requester = supertest('http://localhost:8080')

const fakeAid = '507f1f77bcf86cd799439011'
const fakeUserId = '507f1f77bcf86cd799439012'
const fakePetId = '507f1f77bcf86cd799439013'

describe('Tests funcionales del router /api/adoptions', function () {
  this.timeout(10000)

  before(async () => {
    try {
      await mongoose.connect(process.env.MONGO_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      })
      console.log('Conectado a MongoDB')
    } catch (error) {
      console.error('Error al conectar a MongoDB:', error.message)
      throw error
    }
  })

  it('GET /api/adoptions debe devolver una lista', async () => {
    const res = await requester.get('/api/adoptions')
    expect(res.status).to.equal(200)
    expect(res.body.status).to.equal('success')
    expect(res.body.payload).to.be.an('array')
  })

  it('GET /api/adoptions/:aid con ID inexistente debe devolver 404', async () => {
    const res = await requester.get(`/api/adoptions/${fakeAid}`)
    expect(res.status).to.equal(404)
  })

  it('POST /api/adoptions/:uid/:pid con IDs válidos inexistentes debe devolver 404', async () => {
    const res = await requester.post(`/api/adoptions/${fakeUserId}/${fakePetId}`)
    expect(res.status).to.equal(404)
  })
})
