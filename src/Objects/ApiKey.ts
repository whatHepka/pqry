import { DeleteApiKey } from "./../Commands/DeleteApiKey.js";

/**
 * Represents a Pterodactyl API key
 * @class ApiKey
 */
export class ApiKey {
	/** The unique identifier for this API key */
	identifier: string
	/** Description of the API key */
	description: string
	/** Array of allowed IP addresses for this API key */
	allowed_ips: string[]
	/** Timestamp of when the API key was last used */
	last_used_at: string
	/** Timestamp of when the API key was created */
	created_at: string
	/** The Pterodactyl panel host URL */
	host: string;
	/** The API key for authentication */
	apikey: string;

	/**
	 * Creates a new ApiKey instance
	 * @param {Object} data - API key data object
	 * @param {string} data.identifier - The unique identifier
	 * @param {string} data.description - Description of the API key
	 * @param {string[]} data.allowed_ips - Array of allowed IP addresses
	 * @param {string} data.last_used_at - Last used timestamp
	 * @param {string} data.created_at - Creation timestamp
	 * @param {string} data.host - The panel host URL
	 * @param {string} data.apikey - The API key for authentication
	 */
	constructor (data: {
		identifier: string,
		description: string,
		allowed_ips: string[],
		last_used_at: string,
		created_at: string,
		host: string,
		apikey: string
	}) {
		this.identifier = data.identifier
		this.description = data.description;
		this.allowed_ips = data.allowed_ips;
		this.last_used_at = data.last_used_at;
		this.created_at = data.created_at;
		this.host = data.host;
		this.apikey = data.apikey;
	}

	/**
	 * Deletes this API key
	 * @returns {Promise<string>} Success message
	 */
	async delete() {
		return await DeleteApiKey(this.host, this.apikey, this.identifier)
	}
};