import { GetServers } from "./Commands/GetServers.js";
import { GetApiKeys } from "./Commands/GetApiKeys.js";
import { DeleteApiKey } from "./Commands/DeleteApiKey.js";
import { CreateApiKey } from "./Commands/CreateApiKey.js";
import { GetServer } from "./Commands/GetServer.js";
import { Signal } from "./Commands/Signal.js";
import { SendCommand } from "./Commands/SendCommand.js";
import { UsageInfo } from "./Commands/UsageInfo.js"
import { GetBackups } from "./Commands/GetBackups.js";
import { CreateBackup } from "./Commands/CreateBackup.js";
import { GetBackup } from "./Commands/GetBackup.js";
import { DownloadBackup } from "./Commands/DownloadBackup.js";
import { DeleteBackup } from "./Commands/DeleteBackup.js";
import { GetWebSocketCredentials } from "./Commands/GetWebSocketCredentials.js";
import { ServerWebSocket } from "./Objects/ServerWebSocket.js";
import { Server } from "./Objects/Server.js";
import { Backup } from "./Objects/Backup.js";
import { ApiKey } from "./Objects/ApiKey.js";

/**
 * Main class for interacting with the Pterodactyl Panel API
 * @class PQRY
 */
class PQRY {
	/** The Pterodactyl panel host URL */
	host: any;
	/** The API key for authentication */
    apikey: any;

	/**
	 * Creates a new PQRY instance
	 * @param {Object} data - Configuration data
	 * @param {string} data.host - The Pterodactyl panel host URL
	 * @param {string} data.apikey - The API key for authentication
	 */
	constructor (data: {
		host: any,
		apikey: any
	}) {
		this.host = data.host;
		this.apikey = data.apikey;
	};
	
	/**
	 * Retrieves all servers associated with the API key
	 * @returns {Promise<Server[]>} Array of Server objects
	 */
	async getServers() {
		return GetServers(this.host, this.apikey)
	};

	/**
	 * Retrieves all API keys for the account
	 * @returns {Promise<ApiKey[]>} Array of ApiKey objects
	 */
	async getApiKeys() {
		return GetApiKeys(this.host, this.apikey)
	};

	/**
	 * Deletes an API key by its identifier
	 * @param {string} identifier - The API key identifier to delete
	 * @returns {Promise<string>} Success message
	 */
	async deleteApiKey(identifier: string) {
		return DeleteApiKey(this.host, this.apikey, identifier)
	};

	/**
	 * Creates a new API key
	 * @param {string} description - Description for the new API key
	 * @param {string[]} [allowed_ips] - Optional array of allowed IP addresses
	 * @returns {Promise<ApiKey>} The created ApiKey object
	 */
	async createApiKey(description: string, allowed_ips?: string[]) {
		return CreateApiKey(this.host, this.apikey, description, allowed_ips)
	};

	/**
	 * Retrieves a specific server by its identifier
	 * @param {string} identifier - The server identifier
	 * @returns {Promise<Server>} Server object
	 */
	async getServer(identifier: string) {
		return GetServer(this.host, this.apikey, identifier)
	};

	/**
	 * Sends a power signal to a server
	 * @param {string} identifier - The server identifier
	 * @param {string} signal - The power signal (start, stop, restart, kill)
	 * @returns {Promise<string>} Success message
	 */
	async signal(identifier: string, signal: string) {
		return Signal(this.host, this.apikey, identifier, signal)
	};

	/**
	 * Sends a command to a server
	 * @param {string} identifier - The server identifier
	 * @param {string} command - The command to execute
	 * @returns {Promise<string>} Success message
	 */
	async sendCommand(identifier: string, command: string) {
		return SendCommand(this.host, this.apikey, identifier, command)
	};

	/**
	 * Retrieves resource usage information for a server
	 * @param {string} identifier - The server identifier
	 * @returns {Promise<Object>} Usage information object
	 */
	async usageInfo(identifier: string) {
		return UsageInfo(this.host, this.apikey, identifier)
	};

	/**
	 * Retrieves all backups for a server
	 * @param {string} identifier - The server identifier
	 * @returns {Promise<Backup[]>} Array of Backup objects
	 */
	async getBackups(identifier: string) {
		return GetBackups(this.host, this.apikey, identifier)
	};

	/**
	 * Retrieves a specific backup for a server
	 * @param {string} identifier - The server identifier
	 * @param {string} uuid - The backup UUID
	 * @returns {Promise<Backup>} Backup object
	 */
	async getBackup(identifier: string, uuid: string) {
		return GetBackup(this.host, this.apikey, identifier, uuid)
	};

	/**
	 * Creates a new backup for a server
	 * @param {string} identifier - The server identifier
	 * @returns {Promise<Backup>} The created Backup object
	 */
	async createBackup(identifier: string) {
		return CreateBackup(this.host, this.apikey, identifier)
	};

	/**
	 * Gets a download URL for a backup
	 * @param {string} identifier - The server identifier
	 * @param {string} uuid - The backup UUID
	 * @returns {Promise<string>} Download URL
	 */
	async downloadBackup(identifier: string, uuid: string) {
		return DownloadBackup(this.host, this.apikey, identifier, uuid)
	};

	/**
	 * Deletes a backup
	 * @param {string} identifier - The server identifier
	 * @param {string} uuid - The backup UUID
	 * @returns {Promise<string>} Success message
	 */
	async deleteBackup(identifier: string, uuid: string) {
		return DeleteBackup(this.host, this.apikey, identifier, uuid)
	};

	/**
	 * Retrieves WebSocket credentials for a server
	 * @param {string} identifier - The server identifier
	 * @returns {Promise<Object>} WebSocket credentials object containing token and socket URL
	 */
	async getWebSocketCredentials(identifier: string) {
		return GetWebSocketCredentials(this.host, this.apikey, identifier)
	};
};

export { 
	PQRY,
	GetServers,
	GetApiKeys,
	DeleteApiKey,
	CreateApiKey,
	GetServer,
	Signal,
	SendCommand,
	UsageInfo,
	CreateBackup,
	GetBackup,
	GetBackups,
	DownloadBackup,
	DeleteBackup,
	GetWebSocketCredentials,
	ServerWebSocket,
	Server,
	Backup,
	ApiKey
};