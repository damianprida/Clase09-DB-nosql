class StatusController {
    constructor() {
        // Se atan al objeto para que el router pueda pasarlos como callbacks
        this.ping = this.ping.bind(this)
        this.getStatus = this.getStatus.bind(this)
    }

    ping(request, response) {
        return response.status(200).json({
            ok: true,
            message: "Pong!"
        })
    }

    getStatus(request, response) {
        return response.status(200).json({
            ok: true
        })
    }
}

const statusController = new StatusController()
export default statusController