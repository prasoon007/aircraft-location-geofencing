const { Kafka } = require('kafkajs')

const kafka = new Kafka({
  clientId: 'flight-system',
  brokers: ['localhost:9092']
})

module.exports = kafka