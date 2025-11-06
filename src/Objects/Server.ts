import { Signal } from "./../Commands/Signal.js";
import { SendCommand } from "./../Commands/SendCommand.js"
import { UsageInfo } from "./../Commands/UsageInfo.js";
import { GetBackups } from "./../Commands/GetBackups.js";
import { CreateBackup } from "./../Commands/CreateBackup.js";
import { GetBackup } from "./../Commands/GetBackup.js";
import { DownloadBackup } from "./../Commands/DownloadBackup.js";
import { DeleteBackup } from "./../Commands/DeleteBackup.js";
import { GetWebSocketCredentials } from "./../Commands/GetWebSocketCredentials.js";
import { ServerWebSocket } from "./ServerWebSocket.js";

/**
 * Represents a Pterodactyl server with all its properties and methods
 * @class Server
 */
export class Server {
	/** Whether the current user owns this server */
	server_owner: boolean;
	/** The server identifier */
	identifier: string;
	/** The internal ID of the server */
	internal_id: string;
	/** The UUID of the server */
	uuid: string;
	/** The name of the server */
	name: string;
	/** CPU identifier */
	cpu2: string;
	/** The node where the server is hosted */
	node: string;
	/** The nest ID */
	nest_id: string;
	/** SFTP connection details */
	sftp_details: {
		ip: string,
		port: number
	};
	/** Server description */
	description: string;
	/** Resource limits for the server */
	limits: {
		memory: number,
		swap: number,
		disk: number,
		io: number,
		cpu: number,
		threads: number,
		oop_disabled: boolean
	};
	/** Server invocation command */
	invocation: string;
	/** Docker image used by the server */
	docker_image: string;
	/** Array of egg features */
	egg_features: string[];
	/** Feature limits for databases, allocations, and backups */
	feature_limits: {
		databases: number,
		allocations: number,
		backups: number
	};
	/** Current server status */
	status: any;
	/** Whether the server is suspended */
	is_suspended: boolean;
	/** Whether the server is currently installing */
	is_installing: boolean;
	/** Whether the server is being transferred */
	is_transferring: boolean;
	/** Server allocations (ports, IPs) */
	allocations: any;
	/** The Pterodactyl panel host URL */
	host: string;
	/** The API key for authentication */
	apikey: string;

	/**
	 * Creates a new Server instance
	 * @param {Object} data - Server data object
	 */
	constructor (data: {
		server_owner: boolean,
		identifier: string,
		internal_id: string,
		uuid: string,
		name: string,
		cpu2: string,
		node: string,
		nest_id: string,
		sftp_details: {
			ip: string,
			port: number
		},
		description: string,
		limits: {
			memory: number,
			swap: number,
			disk: number,
			io: number,
			cpu: number,
			threads: number,
			oop_disabled: boolean
		},
		invocation: string,
		docker_image: string,
		egg_features: string[],
		feature_limits: {
			databases: number,
			allocations: number,
			backups: number
		},
		status: any,
		is_suspended: boolean,
		is_installing: boolean,
		is_transferring: boolean,
		allocations: any,
		host: string,
		apikey: string,
	}) {
		this.server_owner = data.server_owner;
		this.identifier = data.identifier;
		this.internal_id = data.internal_id;
		this.uuid = data.uuid;
		this.name = data.name;
		this.cpu2 = data.cpu2;
		this.node = data.node;
		this.nest_id = data.nest_id;
		this.sftp_details = data.sftp_details;
		this.description = data.description;
		this.limits = data.limits;
		this.invocation = data.invocation;
		this.docker_image = data.docker_image;
		this.egg_features = data.egg_features;
		this.feature_limits = data.feature_limits;
		this.status = data.status;
		this.is_suspended = data.is_suspended;
		this.is_installing = data.is_installing;
		this.is_transferring = data.is_transferring;
		this.allocations = data.allocations;
		this.host = data.host;
		this.apikey = data.apikey;
	};

	/**
	 * Power control methods for the server
	 * @property {Function} start - Starts the server
	 * @property {Function} restart - Restarts the server
	 * @property {Function} stop - Stops the server
	 * @property {Function} kill - Forcefully kills the server
	 */
	power = {
		start: () => Signal(this.host, this.apikey, this.identifier, "start"),
		restart: () => Signal(this.host, this.apikey, this.identifier, "restart"),
		stop: () => Signal(this.host, this.apikey, this.identifier, "stop"),
		kill: () => Signal(this.host, this.apikey, this.identifier, "kill")
	};

	/**
	 * Sends a command to the server console
	 * @param {string} command - The command to execute
	 * @returns {Promise<string>} Success message
	 */
	async sendCommand(command: string) {
		return SendCommand(this.host, this.apikey, this.identifier, command);
	};

	/**
	 * Retrieves resource usage information for the server
	 * @returns {Promise<Object>} Usage information object
	 */
	async usage() {
		return UsageInfo(this.host, this.apikey, this.identifier);
	};

	/**
	 * Retrieves all backups for this server
	 * @returns {Promise<Backup[]>} Array of Backup objects
	 */
	async getBackups() {
		return GetBackups(this.host, this.apikey, this.identifier);
	};

	/**
	 * Retrieves a specific backup for this server
	 * @param {string} uuid - The backup UUID
	 * @returns {Promise<Backup>} Backup object
	 */
	async getBackup(uuid: string) {
		return GetBackup(this.host, this.apikey, this.identifier, uuid);
	};

	/**
	 * Creates a new backup for this server
	 * @returns {Promise<Backup>} The created Backup object
	 */
	async createBackup() {
		return CreateBackup(this.host, this.apikey, this.identifier);
	};

	/**
	 * Gets a download URL for a backup
	 * @param {string} uuid - The backup UUID
	 * @returns {Promise<string>} Download URL
	 */
	async downloadBackup(uuid: string) {
		return DownloadBackup(this.host, this.apikey, this.identifier, uuid);
	};

	/**
	 * Deletes a backup
	 * @param {string} uuid - The backup UUID
	 * @returns {Promise<string>} Success message
	 */
	async deleteBackup(uuid: string) {
		return DeleteBackup(this.host, this.apikey, this.identifier, uuid);
	};

	/**
	 * Retrieves WebSocket credentials for this server
	 * @returns {Promise<Object>} WebSocket credentials object
	 */
	async getWebSocketCredentials() {
		return GetWebSocketCredentials(this.host, this.apikey, this.identifier)
	}

	/**
	 * Creates and returns a WebSocket connection for this server
	 * @param {boolean} autoExtend - Whether to automatically extend the WebSocket token when it expires
	 * @returns {ServerWebSocket} ServerWebSocket instance
	 */
	getWebSocket(autoExtend: boolean) {
		return new ServerWebSocket(this, autoExtend);
	}
};