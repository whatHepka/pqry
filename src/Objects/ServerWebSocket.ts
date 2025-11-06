import { Server } from "./Server.js";
import WS from "ws";
import { EventEmitter } from "node:events";

/**
 * WebSocket connection handler for Pterodactyl servers
 * @class ServerWebSocket
 * @extends EventEmitter
 * @fires ServerWebSocket#rawmessage - Emitted when a raw message is received
 * @fires ServerWebSocket#stats - Emitted when server statistics are received
 * @fires ServerWebSocket#log - Emitted when console output is received
 * @fires ServerWebSocket#token_expiring - Emitted when the WebSocket token is expiring
 * @fires ServerWebSocket#token_expired - Emitted when the WebSocket token has expired
 * @fires ServerWebSocket#open - Emitted when authentication succeeds
 * @fires ServerWebSocket#socket_open - Emitted when the socket connection opens
 * @fires ServerWebSocket#close - Emitted when the socket closes
 * @fires ServerWebSocket#error - Emitted when an error occurs
 */
export class ServerWebSocket extends EventEmitter {
    /** The WebSocket connection instance */
    socket: WS | null | undefined;
    /** The Server instance this WebSocket belongs to */
    server: Server;
    /** Whether to automatically extend the token when it expires */
    autoExtend: boolean;
    /** Queue of commands sent while socket is closed */
    closedSendedCommands: any[] = [];

    /**
     * Creates a new ServerWebSocket instance
     * @param {Server} server - The Server instance
     * @param {boolean} [autoExtend] - Whether to automatically extend the token when it expires
     */
    constructor(server: Server, autoExtend?: boolean) {
        super();
        this.server = server;
        this.autoExtend = !!autoExtend;
    }

    /**
     * Authenticates and establishes the WebSocket connection
     * @returns {Promise<void>}
     */
    async auth() {
        const data: {
            token: string,
            socket: string
        } = await this.server.getWebSocketCredentials();
        
        this.socket = new WS(data.socket, [], {
            headers: {
                "Origin": this.server.host,
                "Referer": this.server.host
            }
        });

        this.socket.on("message", (message: any) => {
            this.emit("rawmessage", message.toString);
            message = JSON.parse(message.toString())
            let data = message.args ? message.args[0] : null
            switch(message.event) {
                case "stats": {
                    this.emit("stats", JSON.parse(data));
                    break;
                }
                case "console output": {
                    this.emit("log", data)
                    break;
                }
                case "token expiring": {
                    if (this.autoExtend) {
                        this.socket?.close()
                        this.auth();
                        return;
                    }
                    
                    this.emit("token_expiring");
                    break;
                }
                case "token expired": {
                    this.emit("token_expired");
                    break;
                }
                
                case "auth success": {
                    this.emit("open");
                    break;
                }
            }

        })

        this.socket.on("close", (code, message) => {
            this.emit("close", code, message);
            this.socket = null;
        })

        this.socket.on("error", (message) => {
            this.emit("error", (message));
            this.socket = null;
        })

        this.socket.on("open", () => {
            this.send({"event":"auth","args":[data.token]})
            this.emit("socket_open")
        })
        
    }

    /**
     * Sends a message through the WebSocket connection
     * @param {any} message - The message to send (will be JSON stringified if not a string)
     */
    send(message: any) {
        if (!this.socket) {
            this.closedSendedCommands.push(message)
            return;
        }

        if (typeof message != "string") message = JSON.stringify(message)
        this.socket.send(message);
    }

    /**
     * Sends a command to the server console via WebSocket
     * @param {string} command - The command to execute
     */
    sendCommand(command: string) {
        this.send({"event":"send command","args":[command]})
    }

    /**
     * Sends a power signal to the server via WebSocket
     * @param {string} signal - The power signal (start, stop, restart, kill)
     */
    sendSignal(signal: string) {
        this.send({"event":"set state","args":[signal]})
    }

    /**
     * Requests console logs from the server
     */
    requestLogs() {
        this.send({"event":"send logs","args":[null]})
    }

    /**
     * Requests resource usage statistics from the server
     */
    requestStats() {
        this.send({"event":"send stats","args":[null]})
    }
}