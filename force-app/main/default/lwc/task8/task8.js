function formatRecord(record) {
  return `Account: ${record.name} | Industry: ${record.industry} | Revenue: $${record.revenue}`;
}

function greetUser(name = "Guest", role = "Viewer") {
    return `Welcome,  ${name}! Your role is: ${role} `;
} 


class Vehicle {
    describe() {
        return "Vehicle moving";
    }
}

class Bike extends Vehicle {
    constructor(speed) {
        this.speed = speed;
    }

    describe() {
        return `Vehicle moving at ${this.speed} km/h`;
    }
}