const kafka = require('../../config/kafka')

async function run() {

  const producer = kafka.producer()

  await producer.connect()

  setInterval(async () => {

    const event = {
      aircraftId: "FLIGHT123",
      lat: 28.60 + Math.random() * 0.1,
      lon: 77.20 + Math.random() * 0.1,
      altitude: 34000,
      timestamp: Date.now()
    }

    await producer.send({
      topic: "aircraft.telemetry",
      messages: [
        {
          key: event.aircraftId,
          value: JSON.stringify(event)
        }
      ]
    })

    console.log("Telemetry sent:", event)

  }, 2000)
}

run()