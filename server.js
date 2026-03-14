const express = require('express')
const kafka = require('./config/kafka')
const { checkGeofence } = require('./src/geofencing')
const WebSocket = require('ws')

const app = express()

const wss = new WebSocket.Server({ port: 4000 })

function broadcast(data) {
  wss?.clients?.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data))
    }
  })
}

async function startConsumer() {

  const consumer = kafka.consumer({
    groupId: "tracking-group"
  })

  await consumer.connect()

  await consumer.subscribe({
    topic: "aircraft.telemetry",
    fromBeginning: true
  })

  await consumer.run({
    eachMessage: async ({ message }) => {

      const aircraft = JSON.parse(message.value.toString())

      console.log("Aircraft telemetry:", aircraft)

      const inside = checkGeofence(
        aircraft.lat,
        aircraft.lon
      )

      if (inside) {
        console.log("⚠️ Aircraft entered restricted zone!")
      }``

      broadcast({
        type: "aircraft_position",
        aircraft
      })

    }
  })
}

startConsumer()

app.listen(3000, () => {
  console.log("Tracking service running on port 3000")
})